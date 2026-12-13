#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
雾窗小猫 · 按主题分包构建脚本

把单文件 H5（index.html + assets/）打成「只含一个主题」的 LITE 包，
供小红书小工具等受限容器使用（包体小、无内联脚本、不依赖 fetch）。

用法：
    python tools/build_lite.py --theme cat
    python tools/build_lite.py --theme winter --crf 26
    python tools/build_lite.py --theme all --out dist

产出：
    dist/lite-cat/index.html    外置 app.js 引用，无内联脚本
    dist/lite-cat/app.js        注入 LITE 配置后的脚本
    dist/lite-cat/assets/       仅当前主题的雾图(WebP) + 视频(H.264) + 音频

主网页版不受影响：没有 window.__FOG_LITE__ 时代码走原逻辑。
"""

import argparse
import json
import os
import re
import shutil
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"
HTML_PATH = ROOT / "index.html"

# 所有 LITE 包都要带的公共素材（刮水器刀头是主功能，必须带）
SHARED_ASSETS = ["squeegee-tool.png", "custom-vapor.png"]

THEME_LABEL = {"cat": "猫猫", "winter": "冬日", "dream": "梦核", "garden": "花园"}


# ---------------------------------------------------------------- 工具探测

def find_ffmpeg(explicit=None):
    """ffmpeg 查找顺序：显式参数 → 环境变量 → PATH → imageio-ffmpeg 自带二进制。"""
    if explicit:
        p = Path(explicit)
        return str(p) if p.exists() else None
    env = os.environ.get("FFMPEG_BIN")
    if env and Path(env).exists():
        return env
    which = shutil.which("ffmpeg")
    if which:
        return which
    try:
        import imageio_ffmpeg
        p = imageio_ffmpeg.get_ffmpeg_exe()
        if p and Path(p).exists():
            return p
    except Exception:
        pass
    return None


# ---------------------------------------------------------------- 解析源码

def parse_themes(html):
    """从 index.html 的 THEMES_ALL 里解析出每个主题的场景清单。

    以源码为唯一事实来源，新增场景后构建脚本自动跟上，不用维护第二份清单。
    """
    m = re.search(r"const THEMES_ALL = \[(.*?)\n  \];", html, re.S)
    if not m:
        sys.exit("× 解析失败：index.html 里找不到 THEMES_ALL 数组")

    body = m.group(1)
    parts = re.split(r"\n      key:'([a-z]+)', v0:\d+,", body)
    themes = {}
    it = iter(parts[1:])
    for key, chunk in zip(it, it):
        # 主题自身的 name:'猫猫' 在 scenes 之前，只取场景数组里的名字，避免串位
        scene_block = chunk.split("scenes:", 1)[-1]
        fogs = re.findall(r"fog:'([^']+)'", scene_block)
        vids = re.findall(r"video:'([^']+)'", scene_block)
        names = re.findall(r"name:'([^']+)'", scene_block)
        if len(fogs) != len(vids):
            sys.exit(f"× 主题 {key} 的 fog/video 数量不一致（{len(fogs)} vs {len(vids)}）")
        themes[key] = [
            {"name": names[i] if i < len(names) else f"scene{i+1}", "fog": fogs[i], "video": vids[i]}
            for i in range(len(fogs))
        ]
    return themes


def strip_query(path):
    """assets/record-after.mp4?v=2 → (assets/record-after.mp4, '?v=2')"""
    if "?" in path:
        base, q = path.split("?", 1)
        return base, "?" + q
    return path, ""


# ---------------------------------------------------------------- 容器兼容

# 小红书小工具的内核基线是 Android 8.1 / Chrome 61、ES2017。
# 下面这些写法在老内核里会被整条丢弃，导致 0 尺寸元素 → 白屏，必须在构建时处理：
#   · inset:0            （Chrome 87+）→ 拆成 top/right/bottom/left 四个方向
#   · 100dvh / dvh       （Chrome 108+）→ 换成 vh
#   · min() / aspect-ratio（Chrome 79 / 88+）→ 由 @supports 兜底 + 运行时像素尺寸
#   · flex/grid gap      （Chrome 84 / 66+）→ @supports 兜底成 margin
# 另外容器纯离线，任何在线 CDN 脚本都必须删掉。
COMPAT_CSS = """
  /* ---------- 老内核兜底（仅在 Chrome 61 级别生效，新内核自动跳过） ---------- */
  @supports not (gap: 1px){
    .hud .top-row > * + *{ margin-left:8px; }
    .bottom-row > * + *{ margin-top:10px; }
    .btn-line > * + *{ margin-left:6px; }
    .scene-line > * + *{ margin-top:4px; }
    .scene-switch{ margin:0 -2px; }
    .scene-switch > *{ margin:2px; }
    .scene-btn > * + *{ margin-left:3px; }
    .crop-zoom > * + *{ margin-left:10px; }
    .crop-actions > * + *{ margin-left:8px; }
    .export-actions > * + *{ margin-left:8px; }
  }
  @supports not (aspect-ratio: 1 / 1){
    .frame{ width:100%; max-width:520px; height:calc(100vh - 36px); }
    /* min(100%, N) 在旧内核整条丢弃，width 变 auto 会让弹窗卡片与画幅预览塌成 0 */
    .crop-card{ width:100%; max-width:360px; }
    .export-card{ width:100%; max-width:340px; }
    /* aspect-ratio:9/13 丢失后没有高度；按视口宽度反推（弹窗 20×2 + 卡片 18×2 ≈ 76，留 2px 余量） */
    .crop-stage{ min-height:0; height:calc((100vw - 78px) * 13 / 9); max-height:calc(100vh - 210px); }
  }
"""


def container_compat(page):
    """把页面改造成受限容器（纯离线 + Chrome 61 级内核）能跑的样子。"""
    # 1) 删掉平台注入的在线分析脚本：容器不能联网，留着只会产生失败请求
    page = re.sub(r"[ \t]*<script[^>]+src=\"https?://[^\"]+\"[^>]*>\s*</script>[ \t]*\n", "", page)

    # 2) inset:0 → 四向 longhand（老内核整条丢弃会让元素塌成 0 尺寸）
    page = page.replace("inset:0;", "top:0; right:0; bottom:0; left:0;")

    # 3) dvh → vh
    page = page.replace("100dvh", "100vh").replace("dvh", "vh")

    # 4) 兜底样式追加到最后一个 </style> 之前
    idx = page.rfind("</style>")
    if idx == -1:
        sys.exit("× 解析失败：找不到 </style>")
    page = page[:idx] + COMPAT_CSS + page[idx:]
    return page


# ---------------------------------------------------------------- 转码

def to_webp(src, dst, quality):
    from PIL import Image
    im = Image.open(src).convert("RGB")
    im.save(dst, "WEBP", quality=quality, method=6)


def run(cmd):
    r = subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)
    if r.returncode != 0:
        raise RuntimeError(r.stderr.decode("utf-8", "ignore")[-400:])


def encode_video(ffmpeg, src, dst, crf, preset="slow"):
    run([
        ffmpeg, "-hide_banner", "-loglevel", "error", "-y",
        "-i", str(src),
        "-c:v", "libx264", "-preset", preset, "-crf", str(crf),
        "-pix_fmt", "yuv420p", "-profile:v", "high", "-level", "4.0",
        "-c:a", "aac", "-b:a", "64k", "-ac", "1",
        "-movflags", "+faststart",
        str(dst),
    ])


def encode_audio(ffmpeg, src, dst, bitrate="96k"):
    run([
        ffmpeg, "-hide_banner", "-loglevel", "error", "-y",
        "-i", str(src), "-c:a", "libmp3lame", "-b:a", bitrate, "-ac", "1",
        str(dst),
    ])


# ---------------------------------------------------------------- 打包

def purge(path):
    """递归删目录。某些环境把 shutil.rmtree 重定向到回收站并会失败，
    这里自己逐项删除，保证构建可重复执行。"""
    p = Path(path)
    if not p.exists():
        return
    for child in sorted(p.rglob("*"), key=lambda x: len(x.parts), reverse=True):
        try:
            child.rmdir() if child.is_dir() else child.unlink()
        except OSError:
            pass
    try:
        p.rmdir()
    except OSError:
        pass


def build_one(theme, scenes, args, ffmpeg, html):
    out_dir = Path(args.out) / f"lite-{theme}"
    purge(out_dir)
    (out_dir / "assets").mkdir(parents=True, exist_ok=True)

    manifest = []

    # 1) 雾图 → WebP
    for sc in scenes:
        rel, _q = strip_query(sc["fog"])
        src = ROOT / rel
        if not src.exists():
            sys.exit(f"× 缺素材：{rel}")
        if args.skip_webp:
            dst = out_dir / rel
            shutil.copy2(src, dst)
            sc["fog_out"] = rel
        else:
            dst = out_dir / rel.replace("-fog.png", "-fog.webp")
            if not args.dry_run:
                to_webp(src, dst, args.webp_quality)
            sc["fog_out"] = rel.replace("-fog.png", "-fog.webp")
        manifest.append(("webp" if not args.skip_webp else "image", src, dst))

    # 2) 视频 → H.264（无 ffmpeg 时直接拷贝，体积会超标）
    for sc in scenes:
        rel, _q = strip_query(sc["video"])
        src = ROOT / rel
        if not src.exists():
            sys.exit(f"× 缺素材：{rel}")
        dst = out_dir / rel
        if ffmpeg and not args.dry_run:
            encode_video(ffmpeg, src, dst, args.crf, args.preset)
        elif not args.dry_run:
            shutil.copy2(src, dst)
        manifest.append(("video", src, dst))

    # 3) 音频：雨声与烛火重新编码成 96k 单声道，水滴很小保持原样
    for name, do_encode in (("rain.mp3", True), ("candle.mp3", True), ("water-drop.wav", False)):
        src = ASSETS / name
        if not src.exists():
            continue
        dst = out_dir / "assets" / name
        if args.dry_run:
            pass
        elif do_encode and ffmpeg:
            encode_audio(ffmpeg, src, dst, args.audio_bitrate)
        else:
            shutil.copy2(src, dst)
        manifest.append(("audio", src, dst))

    # 4) 公共素材
    for name in SHARED_ASSETS:
        src = ASSETS / name
        if src.exists():
            dst = out_dir / "assets" / name
            if not args.dry_run:
                shutil.copy2(src, dst)
            manifest.append(("shared", src, dst))

    # 5) HTML：路径替换 + 容器兼容改造 + 拆出外置脚本 + 注入 LITE 配置
    page = html
    if not args.skip_webp:
        page = re.sub(r"(assets/[a-z]+)-fog\.png", r"\1-fog.webp", page)
    page = container_compat(page)

    cfg = {
        "theme": theme,
        "webp": not args.skip_webp,
        "audio": "element",          # 容器里 fetch 不可用，走 <audio> 元素
        "skipHome": not args.keep_home,
        "hideCustom": bool(args.no_custom) and not args.keep_custom,
    }

    m = re.search(r"<script>\n(\(function \(\)\{.*?\n\}\)\(\);\n)</script>", page, re.S)
    if not m:
        m = re.search(r"<script>\n(\(function\(\)\{.*?\n\}\)\(\);\n)</script>", page, re.S)
    if not m:
        sys.exit("× 解析失败：找不到主内联脚本")

    js = "window.__FOG_LITE__=" + json.dumps(cfg, ensure_ascii=False, separators=(",", ":")) + ";\n" + m.group(1)
    page = page[:m.start()] + '<script src="app.js"></script>' + page[m.end():]

    if not args.dry_run:
        (out_dir / "index.html").write_text(page, encoding="utf-8")
        (out_dir / "app.js").write_text(js, encoding="utf-8")

    return out_dir, manifest, cfg


# ---------------------------------------------------------------- 报告

def human(n):
    return f"{n/1048576:.2f} MB" if n >= 1048576 else f"{n/1024:.0f} KB"


def report(out_dir, manifest, cfg, args):
    sizes = []
    for kind, src, dst in manifest:
        if dst.exists():
            sizes.append((kind, dst.relative_to(out_dir).as_posix(), dst.stat().st_size))
    page = out_dir / "index.html"
    app = out_dir / "app.js"
    if page.exists():
        sizes.append(("page", "index.html", page.stat().st_size))
    if app.exists():
        sizes.append(("page", "app.js", app.stat().st_size))

    total = sum(s for _, _, s in sizes)
    by_kind = {}
    for k, _, s in sizes:
        by_kind[k] = by_kind.get(k, 0) + s

    print(f"\n  产出  {out_dir}")
    print(f"  配置  {json.dumps(cfg, ensure_ascii=False)}")
    print("  " + "-" * 52)
    for k in ("webp", "image", "video", "audio", "shared", "page"):
        if k in by_kind:
            print(f"  {k:<8}{human(by_kind[k]):>12}")
    print("  " + "-" * 52)
    limit = args.max_mb * 1048576
    flag = "OK" if total <= limit else "OVER"
    print(f"  {'合计':<7}{human(total):>13}   / 上限 {args.max_mb} MB  [{flag}]")
    if total > limit:
        print(f"  ! 超出 {human(total - limit)}，可调小 --crf 或减少场景")
    return total, limit


# ---------------------------------------------------------------- 入口

def main():
    ap = argparse.ArgumentParser(description="按主题打出 LITE 包")
    ap.add_argument("--theme", default="cat", help="cat / winter / dream / garden / all")
    ap.add_argument("--out", default="dist", help="输出目录（默认 dist）")
    ap.add_argument("--crf", type=int, default=24, help="视频 CRF，越大越小（默认 24）")
    ap.add_argument("--preset", default="slow", help="x264 preset（默认 slow）")
    ap.add_argument("--webp-quality", type=int, default=82, help="WebP 质量（默认 82）")
    ap.add_argument("--audio-bitrate", default="96k", help="音频码率（默认 96k 单声道）")
    ap.add_argument("--max-mb", type=float, default=10.0, help="包体上限（默认 10MB）")
    ap.add_argument("--ffmpeg", default=None, help="指定 ffmpeg 路径")
    ap.add_argument("--skip-webp", action="store_true", help="跳过 WebP 转换（调试用）")
    ap.add_argument("--keep-home", action="store_true", help="保留首页（默认跳过，点开即玩）")
    ap.add_argument("--keep-custom", action="store_true", help="兼容旧命令（默认已保留自定义与导出）")
    ap.add_argument("--no-custom", action="store_true", help="隐藏自定义场景与导出（容器不支持选文件时）")
    ap.add_argument("--dry-run", action="store_true", help="只解析与统计，不写文件")
    args = ap.parse_args()

    html = HTML_PATH.read_text(encoding="utf-8")
    themes = parse_themes(html)

    targets = list(themes) if args.theme == "all" else [args.theme]
    for t in targets:
        if t not in themes:
            sys.exit(f"× 未知主题 {t}，可选：{', '.join(themes)}")

    ffmpeg = find_ffmpeg(args.ffmpeg)
    print(f"ffmpeg: {ffmpeg or '未找到（视频将不压缩，体积会超标）'}")

    started = time.time()
    over = []
    for t in targets:
        scenes = themes[t]
        print(f"\n▶ {t}（{THEME_LABEL.get(t, t)}）· {len(scenes)} 个场景：{'、'.join(s['name'] for s in scenes)}")
        out_dir, manifest, cfg = build_one(t, [dict(s) for s in scenes], args, ffmpeg, html)
        total, limit = report(out_dir, manifest, cfg, args)
        if total > limit:
            over.append((t, total))

    print(f"\n完成，用时 {time.time()-started:.1f}s")
    if over:
        for t, total in over:
            print(f"! {t} 体积 {human(total)} 超过上限")
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
