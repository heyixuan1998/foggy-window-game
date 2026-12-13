
(function(){
  'use strict';
  document.documentElement.classList.add('js');

  const $ = id => document.getElementById(id);
  const frame = $('frame');
  const allVideos = [$('videoRagdoll'), $('videoOrange'), $('videoGolden'), $('videoWhite'), $('videoBlack'), $('videoSiamese'),
    $('videoFountain'), $('videoPoppy'), $('videoDuck'), $('videoButterfly'), $('videoWhiteflower'), $('videoCloud'),
    $('videoPuppy'), $('videoChristmas'), $('videoCampfire'), $('videoSnowman'), $('videoHotspring'), $('videoBread'),
    $('videoPool'), $('videoJellyfish'), $('videoGoldfish'), $('videoPudding'), $('videoCandy'), $('videoRecord')];
  const rainAudio = $('rainAudio');
  const candleAudio = $('candleAudio');
  const dropAudios = [$('dropAudio0'), $('dropAudio1')];
  const fogCanvas = $('fogCanvas');
  const fxCanvas = $('fxCanvas');
  const fogCtx = fogCanvas.getContext('2d');
  const fxCtx = fxCanvas.getContext('2d');
  const customCanvas = $('customCanvas');
  const customCtx = customCanvas.getContext('2d');
  const customImage = $('customImage');
  const customVideo = $('customVideo');
  const customModal = $('customModal');
  const cropCanvas = $('cropCanvas');
  const cropCtx = cropCanvas.getContext('2d');
  const cropZoom = $('cropZoom');
  const cropZoomVal = $('cropZoomVal');
  const cropError = $('cropError');
  const cropHint = $('cropHint');
  const customFileInput = $('customFileInput');
  const exportBtn = $('exportBtn');
  const exportModal = $('exportModal');
  const exportImg = $('exportImg');
  const exportHint = $('exportHint');
  const exportSaveBtn = $('exportSaveBtn');
  const exportCloseBtn = $('exportCloseBtn');
  const progressFill = $('progressFill');
  const progressText = $('progressText');
  const startOverlay = $('startOverlay');
  const heartsLayer = $('heartsLayer');
  const starsLayer = $('starsLayer');
  const flowersLayer = $('flowersLayer');
  const snowLayer = $('snowLayer');
  const sceneSwitch = $('sceneSwitch');
  const themeNextBtn = $('themeNextBtn');
  const themeSwitch = $('themeSwitch');
  const startTitle = $('startTitle');
  const startDesc = $('startDesc');
  const startPreview = $('startPreview');
  const themeTitle = $('themeTitle');
  const bubble = $('bubble');
  const hud = $('hud');
  const homeBtn = $('homeBtn');
  const restoreBtn = $('restoreBtn');
  const breathBtn = $('breathBtn');
  const squeegeeBtn = $('squeegeeBtn');
  const refogBtn = $('refogBtn');
  const hideBtn = $('hideBtn');
  const brushSlider = $('brushSlider');
  const brushVal = $('brushVal');
  const volumeSlider = $('volumeSlider');
  const muteBtn = $('muteBtn');
  const soundFab = $('soundFab');
  const soundPanel = $('soundPanel');
  const noiseLine = $('noiseLine');
  const noiseSlider = $('noiseSlider');
  const noiseVal = $('noiseVal');
  const noiseToggleBtn = $('noiseToggleBtn');

  const CAT_ICON = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false"><path d="M4 9 5 3l4 3h6l4-3 1 6v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill="currentColor"/><circle cx="9" cy="13" r="1.1" fill="var(--glass-strong)" opacity=".8"/><circle cx="15" cy="13" r="1.1" fill="var(--glass-strong)" opacity=".8"/></svg>';
  const svg = body => '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false">' + body + '</svg>';
  const G_ICON = {
    fountain: svg('<path d="M12 3c3.6 4.6 5.6 7.3 5.6 9.7a5.6 5.6 0 0 1-11.2 0C6.4 10.3 8.4 7.6 12 3z" fill="currentColor"/><path d="M5 21h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>'),
    poppy: svg('<g fill="currentColor"><ellipse cx="12" cy="7" rx="3" ry="4"/><ellipse cx="12" cy="17" rx="3" ry="4"/><ellipse cx="7" cy="12" rx="4" ry="3"/><ellipse cx="17" cy="12" rx="4" ry="3"/></g><circle cx="12" cy="12" r="2.2" fill="var(--glass-strong)"/>'),
    duck: svg('<path d="M4 17c0-3.4 2.6-6 6-6h2.5l2-4 2.2 1.2-1.4 3.6c2 .8 3.2 2.6 3.2 5.2z" fill="currentColor"/><circle cx="17.5" cy="12.4" r=".9" fill="var(--glass-strong)"/>'),
    butterfly: svg('<path d="M12 12C8.6 6.4 3.6 6.2 3.6 10.3c0 3.1 3.7 4.3 8.4 2.9M12 12c3.4-5.6 8.4-5.8 8.4-1.7 0 3.1-3.7 4.3-8.4 2.9" fill="currentColor"/><path d="M12 10v8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>'),
    whiteflower: svg('<path d="M12 21V7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><g fill="currentColor"><circle cx="9" cy="7" r="3"/><circle cx="15" cy="10" r="3"/><circle cx="9" cy="13" r="3"/></g>'),
    cloud: svg('<path d="M6.5 18h11a3.5 3.5 0 0 0 .2-7 5.2 5.2 0 0 0-9.8-1.2A4.2 4.2 0 0 0 6.5 18z" fill="currentColor"/>')
  };
  // 冬日主题图标：仍是「图标 + 名称」，不带数字
  const W_ICON = {
    puppy: svg('<path d="M6 10 7 4l4 3h2l4-3 1 6v5a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4z" fill="currentColor"/><circle cx="9.5" cy="14" r="1" fill="var(--glass-strong)"/><circle cx="14.5" cy="14" r="1" fill="var(--glass-strong)"/>'),
    christmas: svg('<path d="M12 3 6 11h2l-3 4h14l-3-4h2z" fill="currentColor"/><path d="M12 15v5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>'),
    campfire: svg('<path d="M12 2c3 4 1.2 5.6 3 8 1.3 1.7 1 3.4-.5 4.5.2-2.5-1.2-3.6-2.2-4.6.2 3-3 3.5-3 6.1A4.7 4.7 0 0 0 14.3 21c2.6 0 4.7-2.2 4.7-5 0-4-4-6.5-7-14z" fill="currentColor"/><path d="M5 21h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>'),
    snowman: svg('<g fill="currentColor"><circle cx="12" cy="14" r="5"/><circle cx="12" cy="7" r="3.2"/></g><path d="M11 14h2" stroke="var(--glass-strong)" stroke-width="1.2"/>'),
    hotspring: svg('<path d="M4 16h16M6 19h12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M9 13c-2-2 2-3 0-5M14 13c-2-2 2-3 0-5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" fill="none"/>'),
    bread: svg('<path d="M4 15c0-4 3.6-7 8-7s8 3 8 7v3a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" fill="currentColor"/><path d="M8 12l2 2M12 10l2 3M16 12l1 2" stroke="var(--glass-strong)" stroke-width="1.2" stroke-linecap="round"/>')
  };
  // 梦核主题图标
  const D_ICON = {
    pool: svg('<path d="M3 16c1.6 0 1.6 1.5 3.2 1.5s1.6-1.5 3.2-1.5 1.6 1.5 3.2 1.5 1.6-1.5 3.2-1.5 1.6 1.5 3.2 1.5 1.6-1.5 3.2-1.5" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M6 13a5 5 0 0 1 10 0z" fill="currentColor" opacity=".55"/>'),
    jellyfish: svg('<path d="M6 13a6 6 0 0 1 12 0c0 2-1 2-1 3s1 1 1 2c0 1-1.2 1-2 0-.6-.8-1.4-.8-2 0-.8 1-2 1-2 0-.6-.8-1.4-.8-2 0-.8 1-2 1-2 0s1-1 1-2-1-1-1-3z" fill="currentColor"/><path d="M9 16v4M12 16v5M15 16v4" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" opacity=".6"/>'),
    goldfish: svg('<path d="M14 12c-3-4-8-4-10 0 2 4 7 4 10 0z" fill="currentColor"/><path d="M14 12l4-4v8z" fill="currentColor"/><circle cx="7.5" cy="11.5" r=".9" fill="var(--glass-strong)"/>'),
    pudding: svg('<path d="M6 19c0-2 1.5-2 1.5-4S7 9 12 9s4.5 4 4.5 6-1.5 2-1.5 4z" fill="currentColor"/><path d="M8 19h8" stroke="var(--glass-strong)" stroke-width="1.2" stroke-linecap="round"/><circle cx="10" cy="13" r=".8" fill="var(--glass-strong)"/><circle cx="14" cy="13" r=".8" fill="var(--glass-strong)"/>'),
    candy: svg('<path d="M9 7h6l3 5-3 5H9l-3-5z" fill="currentColor"/><path d="M6 12 3 9v6zM18 12l3-3v6z" fill="currentColor" opacity=".7"/><path d="M10 10l4 4M14 10l-4 4" stroke="var(--glass-strong)" stroke-width="1.1" stroke-linecap="round"/>'),
    record: svg('<circle cx="12" cy="12" r="8" fill="currentColor"/><circle cx="12" cy="12" r="4.2" fill="var(--glass-strong)" opacity=".5"/><circle cx="12" cy="12" r="1" fill="var(--glass-strong)"/><path d="M18 5l2 12" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>')
  };
  const ALL_ICONS = Object.assign({cat:CAT_ICON}, G_ICON, W_ICON, D_ICON);
  // 三套主题：素材与偏移独立，切换主题只加载当前主题的资源，避免手机首屏一次下载 18 段视频
  // LITE：受限容器（小红书小工具等）用的裁剪配置，由构建脚本注入 window.__FOG_LITE__。
  // 主网页版没有这个对象，下面所有分支都走原逻辑，行为完全不变。
  //   { theme:'cat', webp:true, audio:'element', skipHome:true, hideCustom:true }
  const LITE = window.__FOG_LITE__ || null;
  const THEMES_ALL = [
    {
      key:'cat', v0:0,
      name:'猫猫', title:'雾窗小猫', subtitle:'Foggy window · cat', glyph:'喵',
      desc:'隔着一层水雾与露珠，朦胧里藏着一只温暖的小猫。<br>用指尖轻轻擦拭玻璃，让画面与声音慢慢清晰。<br>建议戴上耳机，听一会儿雨与呼噜。',
      scenes:[
        { name:'布偶', fog:'assets/ragdoll-fog.png', video:'assets/ragdoll-after.mp4', dx:0.025, dy:0, icon:'cat' },
        { name:'橘白', fog:'assets/orange-fog.png', video:'assets/orange-after.mp4', dx:0.017, dy:-0.014, icon:'cat' },
        { name:'金渐层', fog:'assets/golden-fog.png', video:'assets/golden-after.mp4', dx:0, dy:0, icon:'cat' },
        { name:'白猫', fog:'assets/white-fog.png', video:'assets/white-after.mp4', dx:0, dy:0, icon:'cat', live:true },
        { name:'黑猫', fog:'assets/black-fog.png', video:'assets/black-after.mp4', dx:0, dy:0, icon:'cat' },
        { name:'暹罗', fog:'assets/siamese-fog.png', video:'assets/siamese-after.mp4', dx:-0.023, dy:0.014, icon:'cat' }
      ]
    },
    {
      key:'winter', v0:12,
      name:'冬日', title:'雾窗冬日', subtitle:'Foggy window · winter', glyph:'❄',
      desc:'隔着一层白雾与冰花，朦胧里藏着一个安静的冬天。<br>用指尖轻轻擦拭玻璃，让小狗、雪人与光慢慢清晰。<br>建议戴上耳机，听一会儿画面里的声音。',
      scenes:[
        { name:'小狗', fog:'assets/puppy-fog.png', video:'assets/puppy-after.mp4', dx:0, dy:0, icon:'puppy' },
        { name:'圣诞', fog:'assets/christmas-fog.png', video:'assets/christmas-after.mp4', dx:0, dy:0, icon:'christmas' },
        { name:'篝火', fog:'assets/campfire-fog.png', video:'assets/campfire-after.mp4', dx:0, dy:0, icon:'campfire' },
        { name:'雪人', fog:'assets/snowman-fog.png', video:'assets/snowman-after.mp4', dx:0, dy:0, icon:'snowman' },
        { name:'温泉', fog:'assets/hotspring-fog.png', video:'assets/hotspring-after.mp4', dx:0, dy:0, icon:'hotspring' },
        { name:'面包', fog:'assets/bread-fog.png', video:'assets/bread-after.mp4', dx:0, dy:0, icon:'bread' }
      ]
    },
    {
      key:'dream', v0:18,
      name:'梦核', title:'雾窗梦核', subtitle:'Foggy window · dreamcore', glyph:'✧',
      desc:'像一场不肯醒来的午后，熟悉却说不清在哪里。<br>用指尖轻轻擦拭玻璃，让泳池、水母与光慢慢清晰。<br>建议戴上耳机，听一会儿画面里的声音。',
      scenes:[
        { name:'泳池', fog:'assets/pool-fog.png', video:'assets/pool-after.mp4', dx:0, dy:0, icon:'pool' },
        { name:'水母', fog:'assets/jellyfish-fog.png', video:'assets/jellyfish-after.mp4', dx:0, dy:0, icon:'jellyfish' },
        { name:'金鱼', fog:'assets/goldfish-fog.png', video:'assets/goldfish-after.mp4', dx:0, dy:0, icon:'goldfish' },
        { name:'布丁', fog:'assets/pudding-fog.png', video:'assets/pudding-after.mp4', dx:0, dy:0, icon:'pudding' },
        { name:'软糖', fog:'assets/candy-fog.png', video:'assets/candy-after.mp4', dx:0, dy:0, icon:'candy' },
        { name:'唱片', fog:'assets/record-fog.png', video:'assets/record-after.mp4?v=2', dx:0, dy:0, icon:'record' }
      ]
    },
    {
      key:'garden', v0:6,
      name:'花园', title:'雾窗花园', subtitle:'Foggy window · garden', glyph:'✿',
      desc:'隔着一层水雾与露珠，朦胧里藏着一座安静的花园。<br>用指尖轻轻擦拭玻璃，让喷泉、花与光慢慢清晰。<br>建议戴上耳机，听一会儿花园里的风与鸟鸣。',
      scenes:[
        { name:'喷泉', fog:'assets/fountain-fog.png?v=2', video:'assets/fountain-after.mp4', dx:0, dy:0, icon:'fountain' },
        { name:'虞美人', fog:'assets/poppy-fog.png', video:'assets/poppy-after.mp4', dx:0.0208, dy:0.0105, icon:'poppy' },
        { name:'鸭子', fog:'assets/duck-fog.png', video:'assets/duck-after.mp4', dx:0, dy:0, icon:'duck' },
        { name:'蝴蝶', fog:'assets/butterfly-fog.png', video:'assets/butterfly-after.mp4', dx:-0.0167, dy:0, icon:'butterfly', live:true },
        { name:'白花', fog:'assets/whiteflower-fog.png', video:'assets/whiteflower-after.mp4', dx:0.0187, dy:0.0129, icon:'whiteflower' },
        { name:'彩云', fog:'assets/cloud-fog.png', video:'assets/cloud-after.mp4', dx:0, dy:0, icon:'cloud' }
      ]
    }
  ];
  // LITE 包里雾图换成 WebP，运行时统一切后缀（`?v=2` 这类查询串保持不动）
  if(LITE && LITE.webp){
    THEMES_ALL.forEach(t => t.scenes.forEach(sc => {
      sc.fog = sc.fog.replace(/-fog\.png/, '-fog.webp');
    }));
  }
  const THEMES = LITE && LITE.theme
    ? (THEMES_ALL.filter(t => t.key === LITE.theme).length
        ? THEMES_ALL.filter(t => t.key === LITE.theme)
        : [THEMES_ALL[0]])
    : THEMES_ALL;
  let themeIndex = 0, sceneIndex = 0;
  let scenes = THEMES[0].scenes;
  // 图片按需创建、视频复用页面里的 24 个元素（DOM 顺序：猫猫、花园、冬日、梦核）
  const beforeImgsByTheme = THEMES.map(t => t.scenes.map(() => new Image()));
  // 视频元素按主题分组：每组从自己的 DOM 起点（v0）开始取，顺序与 THEMES 一致
  const videosByTheme = THEMES.map(t => allVideos.slice(t.v0, t.v0 + t.scenes.length));
  const themeLoaded = [0,0,0,0];
  let beforeImgs = beforeImgsByTheme[0];
  let baseVideos = videosByTheme[0];
  let beforeImg = beforeImgs[0];
  let baseVideo = baseVideos[0];
  const rainOn = () => !customMode && !customAudition && themeIndex === 0;
  const candleOn = () => !customMode && !customAudition && themeIndex === 0 && sceneIndex === 2;
  // ---------- 自定义画面状态 ----------
  // customMode 开启时，底层改由 customCanvas 逐帧绘制用户媒体，雾层从首帧现场合成；
  // 四主题逻辑完全保留，点「前往下一主题」或「我的画面」可退出。
  let customMode = false;
  // 正在画幅弹窗里挑选/编辑素材：还没确认，但声音已经切成白噪音
  let customAudition = false;
  let customMedia = null;            // 正在使用的 HTMLImageElement / HTMLVideoElement
  let customKind = 'image';          // 'image'（含 GIF）或 'video'
  let customReady = false;           // 素材是否已加载可绘制
  let customFogReady = false;        // 雾层是否已就绪
  let customUrl = '';                // 当前 objectURL，切换时释放
  let customZoom = 1;                // 画幅缩放 1..2.6
  let customPanX = 0, customPanY = 0; // 画幅偏移（画面宽高比例，-0.5..0.5）
  let cropZoomTmp = 1, cropPanXTmp = 0, cropPanYTmp = 0; // 弹窗里未确认的临时画幅
  let cropMedia = null;              // 弹窗里待确认的素材
  let cropKind = 'image';
  let cropReady = false;
  let cropUrl = '';
  let cropDrag = null;
  const cropPointers = new Map();
  let cropPinch = null;

  const fogSource = document.createElement('canvas');
  const fogSourceCtx = fogSource.getContext('2d');
  // 自定义画面：先把媒体帧按画幅画到离屏画布，再模糊合成雾层
  const fogMediaCanvas = document.createElement('canvas');
  const fogMediaCtx = fogMediaCanvas.getContext('2d');
  // 刮水器写实刀头（用户提供的商品图抠图，透明底）。刮条水平在下、手柄朝上。
  const squeegeeToolImg = new Image();
  squeegeeToolImg.src = 'assets/squeegee-tool.png';
  // 自定义场景专用水汽层：从用户提供的水滴玻璃图提取，背景已调透明
  const vaporImg = new Image();
  vaporImg.src = 'assets/custom-vapor.png';
  vaporImg.onload = () => {
    if(customMode && customReady){
      buildFogSource();
      if(clearedCount === 0) resetFog();
    }
  };

  let W = 0, H = 0, DPR = 1, imagesReady = false;
  let started = false;

  const GRID_W = 48, GRID_H = 72;
  const grid = new Uint8Array(GRID_W * GRID_H);
  let clearedCount = 0;
  // 画笔大小：滑杆 30–220，连续可调
  let brushScale = 1;
  const BRUSH = () => Math.max(6, W * 0.095 * brushScale);

  let pointerDown = false, lastX = 0, lastY = 0, downX = 0, downY = 0;
  let hoverX = 0, hoverY = 0, hoverSeen = false;
  let lastMoveTime = 0, lastWipeSound = 0, movedDist = 0;
  let lastInteraction = performance.now();
  let strokePoints = [], lastStrokeX = 0, lastStrokeY = 0;
  let progressDirty = false, lastPct = -1;

  let brushCanvas = null, brushR = 0;
  // 刮水器：宽矩形刮刀，面积远大于手指画笔，用于快速清掉大面和边角
  let squeegeeOn = false;
  let squeegeeCanvas = null, sqHalfW = 0, sqHalfH = 0, sqPad = 0;
  // 写实图里 T 形握持点（手柄接刮条处）的相对位置
  const SQ_GRIP_X = 0.46, SQ_GRIP_Y = 0.20;
  // 刀头只在竖直/水平两档间切换：横拖用竖直刀头、竖拖用水平刀头，一次拖动内锁定不晃
  const SQ_ANGLE_V = Math.PI / 2, SQ_ANGLE_H = 0;
  let sqAngle = SQ_ANGLE_V, sqAngleLocked = false;
  let runners = [], sparkles = [], ripples = [];
  let refogging = false, refogT = 0, refogDur = 900, refogPrev = 0, refogPct = 0;
  let breathEnabled = false, idleRefogging = false;

  // ---------- audio ----------
  let audioCtx = null, masterGain = null, ambientFilter = null, purrMaster = null, levelAnalyser = null;
  let noiseWhite = null, noiseBrown = null, noisePink = null, audioReady = false;
  let volume = 0.7, muted = false;
  let homeMode = false;
  // 自定义场景的通用白噪音：本地实时合成，无版权素材依赖；独立开关与音量
  let whiteNoiseOn = true, whiteNoiseVol = 0.45;
  let whiteNoiseGainNode = null, whiteNoiseSrc = null;
  // 雨声/水滴通过 Web Audio 统一混音，避免移动端 HTML5 媒体抢占
  let rainGainNode = null, candleGainNode = null, dropBus = null, videoGainNodes = [];
  let mediaThroughWebAudio = false, videoThroughWebAudio = false, candleThroughWebAudio = false;
  // 雨声/水滴优先解码成 AudioBuffer 播放：移动端 createMediaElementSource 接 <audio> 常完全无声
  let rainBuffer = null, dropBuffers = [], rainSrc = null, rainViaBuffer = false;
  let candleBuffer = null, candleSrc = null, candleViaBuffer = false;
  // 烛火素材本身电平很低，需要放大才能在雨声之上听见
  const CANDLE_LEVEL = 2.2;
  window.__audioState = () => ({mwa:mediaThroughWebAudio, vwa:videoThroughWebAudio, cwa:candleThroughWebAudio, viaBuf:rainViaBuffer, rainBuf:!!rainBuffer, candleBuf:!!candleBuffer, candleViaBuf:candleViaBuffer, dropBufs:dropBuffers.length, ctx:audioCtx && audioCtx.state, master:masterGain && masterGain.gain.value, rainGain:rainGainNode && rainGainNode.gain.value, candleGain:candleGainNode && candleGainNode.gain.value, whiteNoiseGain:whiteNoiseGainNode && whiteNoiseGainNode.gain.value, homeMode, customMode, customAudition, videoGains:videoGainNodes.map(g=>g.gain.value)});
  // 调试用：读主输出电平，确认真的在出声（0 表示静音）
  window.__audioLevel = () => {
    if(!audioCtx || !levelAnalyser) return -1;
    try{
      const buf = new Float32Array(levelAnalyser.fftSize);
      levelAnalyser.getFloatTimeDomainData(buf);
      let s = 0;
      for(let i=0;i<buf.length;i++) s += buf[i]*buf[i];
      return Math.sqrt(s / buf.length);
    }catch(err){ return -2; }
  };

  function makeNoiseBuffer(ctx, seconds, type){
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for(let i=0;i<len;i++){
      const w = Math.random()*2-1;
      if(type === 'brown'){ last = (last + 0.02*w)/1.02; d[i] = last*3.5; }
      else if(type === 'pink'){ last = 0.97*last + 0.03*w; d[i] = last*3.2; }
      else { d[i] = w; }
    }
    return buf;
  }

  // ---------- 音频素材解码（移动端可靠播放的关键） ----------
  function fetchAsArrayBuffer(url){
    if(window.fetch && location.protocol !== 'file:'){
      return fetch(url, {cache:'force-cache'}).then(r => {
        if(!r.ok) throw new Error('HTTP ' + r.status);
        return r.arrayBuffer();
      });
    }
    return new Promise((res, rej) => {
      const xhr = new XMLHttpRequest();
      xhr.open('GET', url, true);
      xhr.responseType = 'arraybuffer';
      xhr.onload = () => {
        if(xhr.status === 200 || xhr.status === 0){ res(xhr.response); }
        else { rej(new Error('HTTP ' + xhr.status)); }
      };
      xhr.onerror = () => rej(new Error('xhr error'));
      xhr.send();
    });
  }

  function decodeAudioFile(url){
    return fetchAsArrayBuffer(url).then(buf => new Promise((res, rej) => {
      if(!audioCtx){ rej(new Error('no ctx')); return; }
      let settled = false;
      const ok = b => { if(!settled){ settled = true; res(b); } };
      const bad = e => { if(!settled){ settled = true; rej(e); } };
      try{
        // 老版 Safari 只支持回调式 decodeAudioData，两种都接
        const p = audioCtx.decodeAudioData(buf, ok, bad);
        if(p && typeof p.then === 'function') p.then(ok, bad);
      }catch(err){ bad(err); }
    }));
  }

  function loadAudioAssets(){
    // LITE 容器里没有网络请求能力（fetch 一律失败），直接走 <audio> 元素播放
    if(LITE && LITE.audio === 'element') return;
    decodeAudioFile('assets/rain.mp3').then(buf => {
      rainBuffer = buf;
      startRainBuffer();
    }).catch(() => { /* 解码失败时继续用 <audio> 元素兜底 */ });

    decodeAudioFile('assets/candle.mp3').then(buf => {
      candleBuffer = buf;
      startCandleBuffer();
    }).catch(() => {});

    // 两个水滴元素指向同一个文件，按 URL 去重只解码一次；
    // 每次播放都新建 BufferSource，所以一个 buffer 就够叠加多次
    const urls = [];
    dropAudios.forEach(a => {
      const url = a.getAttribute('src');
      if(url && urls.indexOf(url) < 0) urls.push(url);
    });
    urls.forEach(url => {
      decodeAudioFile(url).then(buf => { dropBuffers.push(buf); }).catch(() => {});
    });
  }

  // 雨声用单个循环 BufferSource，接在 rainGainNode 上，天然不会被其它声音打断
  function startRainBuffer(){
    if(!audioCtx || !rainBuffer || rainSrc) return;
    if(audioCtx.state === 'suspended'){
      try{ const p = audioCtx.resume(); if(p && p.catch) p.catch(()=>{}); }catch(err){}
    }
    try{
      rainSrc = audioCtx.createBufferSource();
      rainSrc.buffer = rainBuffer;
      rainSrc.loop = true;
      rainSrc.connect(rainGainNode);
      rainSrc.start(0);
      rainViaBuffer = true;
      mediaThroughWebAudio = true;
      // 缓冲区已经在放，停掉媒体元素避免双份
      try{ rainAudio.pause(); }catch(err){}
      try{ rainAudio.muted = true; }catch(err){}
    }catch(err){ rainSrc = null; }
  }

  // 烛火同样是循环 BufferSource，常驻播放，只靠 GainNode 决定听得见与否
  function startCandleBuffer(){
    if(!audioCtx || !candleBuffer || candleSrc) return;
    if(audioCtx.state === 'suspended'){
      try{ const p = audioCtx.resume(); if(p && p.catch) p.catch(()=>{}); }catch(err){}
    }
    try{
      candleSrc = audioCtx.createBufferSource();
      candleSrc.buffer = candleBuffer;
      candleSrc.loop = true;
      candleSrc.connect(candleGainNode);
      candleSrc.start(0);
      candleViaBuffer = true;
      try{ candleAudio.pause(); }catch(err){}
      try{ candleAudio.muted = true; }catch(err){}
      applyVolume();
    }catch(err){ candleSrc = null; }
  }

  function initAudio(){
    if(audioCtx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if(!AC) return;
    audioCtx = new AC();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = volume;
    masterGain.connect(audioCtx.destination);
    levelAnalyser = audioCtx.createAnalyser();
    levelAnalyser.fftSize = 2048;
    masterGain.connect(levelAnalyser);

    // 雨声与水滴：先把 mp3/wav 解码成 AudioBuffer，再用 BufferSource 播放。
    // 移动端（iOS Safari / 微信 WKWebView / 部分安卓浏览器）把 <audio> 接入
    // createMediaElementSource 后经常完全没声音，解码播放是唯一稳定的路子；
    // 而且雨声只挂一个 loop 源，永远不会被猫叫、擦除声、水滴声抢占。
    rainGainNode = audioCtx.createGain();
    rainGainNode.gain.value = rainOn() && !muted ? 0.45 : 0;
    rainGainNode.connect(masterGain);
    dropBus = audioCtx.createGain();
    dropBus.gain.value = muted ? 0 : 0.9;
    dropBus.connect(masterGain);
    // 烛火总线：解码后走 GainNode，元素只做兜底（见 applyVolume）
    candleGainNode = audioCtx.createGain();
    candleGainNode.gain.value = 0;
    candleGainNode.connect(masterGain);
    candleThroughWebAudio = true;
    loadAudioAssets();
    // 视频音轨（小猫叫声）保持原生播放：雨声、水滴、烛火都已经在 Web Audio 里，
    // 不会和 <video> 抢音频会话；再套一层 createMediaElementSource 反而在手机上容易无声。
    videoThroughWebAudio = false;

    noiseWhite = makeNoiseBuffer(audioCtx, 2, 'white');
    noiseBrown = makeNoiseBuffer(audioCtx, 4, 'brown');
    noisePink = makeNoiseBuffer(audioCtx, 2, 'pink');
    const now = audioCtx.currentTime;

    // 自定义场景白噪音：本地合成的柔和白噪声，低通去掉刺耳高频
    if(!whiteNoiseSrc){
      const wnBuffer = makeNoiseBuffer(audioCtx, 8, 'white');
      whiteNoiseSrc = audioCtx.createBufferSource();
      whiteNoiseSrc.buffer = wnBuffer; whiteNoiseSrc.loop = true;
      const wnFilter = audioCtx.createBiquadFilter();
      wnFilter.type = 'lowpass'; wnFilter.frequency.value = 2200; wnFilter.Q.value = 0.4;
      whiteNoiseGainNode = audioCtx.createGain(); whiteNoiseGainNode.gain.value = 0;
      whiteNoiseSrc.connect(wnFilter).connect(whiteNoiseGainNode).connect(masterGain);
      whiteNoiseSrc.start();
    }

    // 温柔的环境底噪：低通棕噪声（雨夜 / 微风）
    const src1 = audioCtx.createBufferSource();
    src1.buffer = noiseBrown; src1.loop = true;
    ambientFilter = audioCtx.createBiquadFilter();
    ambientFilter.type = 'lowpass'; ambientFilter.frequency.value = 600; ambientFilter.Q.value = 0.4;
    const ambientGain = audioCtx.createGain(); ambientGain.gain.value = 0;
    src1.connect(ambientFilter).connect(ambientGain).connect(masterGain); src1.start();
    ambientGain.gain.setTargetAtTime(0, now, 0.1); // 真实雨声替代

    // 轻微的高频雨丝
    const src2 = audioCtx.createBufferSource();
    src2.buffer = noisePink; src2.loop = true;
    const hp = audioCtx.createBiquadFilter();
    hp.type = 'highpass'; hp.frequency.value = 1500;
    const hiss = audioCtx.createGain(); hiss.gain.value = 0; // 真实雨声替代
    src2.connect(hp).connect(hiss).connect(masterGain); src2.start();

    // 呼吸般缓慢起伏的滤波
    const lfo = audioCtx.createOscillator(); lfo.frequency.value = 0.09;
    const lfoG = audioCtx.createGain(); lfoG.gain.value = 170;
    lfo.connect(lfoG).connect(ambientFilter.frequency); lfo.start();

    // 温暖的和声底噪
    [110, 164.8].forEach((f, i) => {
      const o = audioCtx.createOscillator(); o.type = 'sine'; o.frequency.value = f;
      const g = audioCtx.createGain(); g.gain.value = 0;
      o.connect(g).connect(masterGain); o.start();
      g.gain.setTargetAtTime(0, now, 0.1); // 真实雨声替代
    });

    // 猫呼噜：低频噪声 + 26Hz 颤动，随清晰度渐强
    const psrc = audioCtx.createBufferSource(); psrc.buffer = noiseBrown; psrc.loop = true;
    const plp = audioCtx.createBiquadFilter(); plp.type = 'lowpass'; plp.frequency.value = 250;
    const trem = audioCtx.createGain(); trem.gain.value = 0.5;
    const plfo = audioCtx.createOscillator(); plfo.frequency.value = 26;
    const plfoG = audioCtx.createGain(); plfoG.gain.value = 0.5;
    plfo.connect(plfoG).connect(trem.gain); plfo.start();
    purrMaster = audioCtx.createGain(); purrMaster.gain.value = 0;
    psrc.connect(plp).connect(trem).connect(purrMaster).connect(masterGain); psrc.start();

    audioReady = true;
    // 初始化后立刻按当前主题设定增益：从花园主题直接开局时雨声必须为 0
    applyVolume();
  }

  function applyVolume(){
    const t = audioCtx ? audioCtx.currentTime : 0;
    // 回到起始页时所有声音都归零，避免后台残留
    const silent = homeMode;
    // 雨声/水滴：缓冲区路径统一由 GainNode 控制
    // 花园主题只保留视频原声，雨声增益归零（猫猫主题沿用雨声）
    if(rainGainNode) rainGainNode.gain.setTargetAtTime(!silent && rainOn() && !muted ? 0.45 : 0, t, 0.05);
    if(dropBus) dropBus.gain.setTargetAtTime(!silent && !muted ? 0.9 : 0, t, 0.05);
    if(rainViaBuffer){
      // 已经在用解码缓冲区播放，媒体元素必须静音，否则会双份
      try{ rainAudio.muted = true; }catch(err){}
      dropAudios.forEach(a => { a.muted = true; });
    }else{
      if(rainAudio){ rainAudio.muted = muted || !rainOn(); rainAudio.volume = rainOn() && !muted ? Math.min(1, volume * 0.45) : 0; }
      dropAudios.forEach(a => { a.muted = muted; a.volume = muted ? 0 : Math.min(1, volume * 0.9); });
    }
    // 烛火声只跟随金渐层场景，音量与静音按钮统一控制
    if(candleViaBuffer){
      try{ candleAudio.muted = true; }catch(err){}
      if(candleGainNode) candleGainNode.gain.setTargetAtTime(!silent && candleOn() && !muted ? CANDLE_LEVEL : 0, t, 0.05);
    }else if(candleThroughWebAudio){
      // 兜底：<audio> 元素直接输出，音量按场景与总音量算
      candleAudio.muted = silent || muted || !candleOn();
      candleAudio.volume = !silent && candleOn() ? Math.min(1, volume * CANDLE_LEVEL) : 0;
      if(candleGainNode) candleGainNode.gain.setTargetAtTime(0, t, 0.05);
    }
    // 视频保留原声（小猫叫声），跟随总音量与静音按钮
    if(videoThroughWebAudio){
      videoGainNodes.forEach((g,i) => { if(g) g.gain.setTargetAtTime((!silent && i === sceneIndex && !muted) ? volume : 0, t, 0.05); });
      baseVideos.forEach(v => { v.muted = false; v.volume = 1; });
    }else{
      // 原生播放：只让当前画面出声，其余全部静音，避免跨主题多路叠在一起
      allVideos.forEach(v => { v.muted = true; });
      if(baseVideo && !customMode && !customAudition && !silent){ baseVideo.muted = muted; baseVideo.volume = muted ? 0 : Math.min(1, volume); }
    }
    // 自定义场景用无版权白噪音替代素材自带音乐，避免视频背景音乐版权问题
    if(customMode && customKind === 'video'){
      customVideo.muted = true;
      customVideo.volume = 0;
    }
    if(whiteNoiseGainNode){
      const on = !silent && (customMode || customAudition) && whiteNoiseOn && !muted;
      whiteNoiseGainNode.gain.setTargetAtTime(on ? whiteNoiseVol * 0.22 : 0, t, 0.05);
    }
    if(!masterGain) return;
    masterGain.gain.setTargetAtTime(silent || muted ? 0 : volume, t, 0.05);
  }

  // iOS Safari / 微信 WKWebView 音频解锁：
  // 1) 用隐藏 <audio> 在真实手势里实际播放一次（全静音 buffer 不算，微信只认 HTML5 media）
  // 2) resume AudioContext 并播放一个极短的"有声"脉冲，确保音频会话真正激活
  // 3) 多次重试，覆盖首次手势丢失 / JSBridge 延迟就绪的机型
  let unlockEl = null, audioUnlocked = false, unlockRetry = 0;
  function primeMedia(){
    try{
      if(!unlockEl) unlockEl = $('unlockAudioEl');
      if(!unlockEl) return;
      unlockEl.muted = false;
      unlockEl.volume = 0.01; // 人耳几乎听不见，但算"真实播放"
      const p = unlockEl.play();
      if(p && typeof p.catch === 'function') p.catch(()=>{});
    }catch(err){}
    // 雨声与视频原声都在手势里预热，保证移动端能出声
    try{
      if(rainAudio && !rainViaBuffer && rainOn()){
        rainAudio.muted = muted;
        rainAudio.volume = muted ? 0 : volume*0.45;
        const rp = rainAudio.play(); if(rp && rp.catch) rp.catch(()=>{});
      }
    }catch(err){}
    // 烛火声在手势里预热，仅金渐层场景需要；走缓冲区时无需预热元素
    try{
      if(!candleViaBuffer){
        candleAudio.muted = muted || !candleOn();
        candleAudio.volume = candleOn() ? Math.min(1, volume * CANDLE_LEVEL) : 0;
        if(candleOn()){ const cp = candleAudio.play(); if(cp && cp.catch) cp.catch(()=>{}); }
      }
    }catch(err){}
    // 水滴声在手势里预热一次，保证移动端首次触碰猫猫也能出声
    // 走 Web Audio 时 AudioContext 已由 unlockAudio 解锁，无需预热元素
    try{
      if(!mediaThroughWebAudio){
        const a = dropAudios[0];
        if(a){ a.muted = false; a.volume = 0.01; const dp = a.play(); if(dp && dp.catch) dp.catch(()=>{}); }
      }
    }catch(err){}
    try{
      allVideos.forEach(v => { if(v !== baseVideo){ try{ v.pause(); }catch(err){} } });
      if(customMode || customAudition){
        // 自定义场景/正在挑图：预置视频（猫叫）绝不能放出来，声音只留白噪音
        allVideos.forEach(v => { try{ v.pause(); }catch(err){} v.muted = true; });
        if(customMode && customKind === 'video'){ try{ const p = customVideo.play(); if(p && p.catch) p.catch(()=>{}); }catch(err){} }
      }else{
        if(videoThroughWebAudio){ baseVideos.forEach(v => { v.muted = false; v.volume = 1; }); }
        else if(baseVideo){ baseVideo.muted = muted; baseVideo.volume = muted ? 0 : volume; }
        if(baseVideo){ const vp = baseVideo.play(); if(vp && vp.catch) vp.catch(()=>{}); }
      }
    }catch(err){}
  }
  function audiblePulse(ctx){
    // 极轻的 440Hz 短脉冲（约 60ms，音量 0.02），让系统认定"真的出声了"
    try{
      const dur = 0.06, sr = ctx.sampleRate;
      const b = ctx.createBuffer(1, Math.floor(sr*dur), sr);
      const d = b.getChannelData(0);
      for(let i=0;i<d.length;i++){
        const env = 1 - i/d.length;
        d[i] = Math.sin(2*Math.PI*440*i/sr) * 0.02 * env;
      }
      const s = ctx.createBufferSource(); s.buffer = b;
      const g = ctx.createGain(); g.gain.value = 1;
      s.connect(g).connect(ctx.destination);
      s.start(0);
    }catch(err){}
  }
  function unlockAudio(){
    primeMedia();
    if(!audioCtx) return;
    // iOS 除了 suspended，还会出现 interrupted（来电 / 切后台），两种都要 resume
    if(audioCtx.state !== 'running'){
      try{ const p = audioCtx.resume(); if(p && p.catch) p.catch(()=>{}); }catch(err){}
    }
    if(audioCtx.state === 'running'){
      if(!audioUnlocked){ audiblePulse(audioCtx); audioUnlocked = true; }
      if(unlockEl){ try{ unlockEl.pause(); }catch(err){} }
      if(rainAudio && !rainViaBuffer && rainOn() && rainAudio.paused){ try{ const rp = rainAudio.play(); if(rp && rp.catch) rp.catch(()=>{}); }catch(err){} }
      return;
    }
    // 未就绪则短间隔重试若干次
    if(unlockRetry < 12){ unlockRetry++; setTimeout(unlockAudio, 120); }
  }

  function playWipe(speed){
    if(!audioReady) return;
    const now = audioCtx.currentTime;
    const src = audioCtx.createBufferSource();
    src.buffer = noiseWhite;
    src.playbackRate.value = 0.9 + Math.random()*0.35;
    const bp = audioCtx.createBiquadFilter();
    bp.type = 'bandpass'; bp.frequency.value = 700 + Math.min(speed, 2000)*0.9; bp.Q.value = 0.7;
    const g = audioCtx.createGain();
    const amp = Math.min(0.12, 0.022 + speed*0.000035);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(amp, now+0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, now+0.085);
    src.connect(bp).connect(g).connect(masterGain);
    src.start(now); src.stop(now+0.095);
  }

  // 触碰小猫：真实水滴声。优先用解码好的 AudioBuffer（移动端最可靠），
  // 解码没完成或失败时退回 <audio> 元素播放。
  let dropIdx = 0;
  function playDrop(){
    if(audioCtx && dropBuffers.length){
      const buf = dropBuffers[dropIdx++ % dropBuffers.length];
      if(buf){
        if(audioCtx.state === 'suspended'){
          try{ const p = audioCtx.resume(); if(p && p.catch) p.catch(()=>{}); }catch(err){}
        }
        try{
          const s = audioCtx.createBufferSource();
          s.buffer = buf;
          s.connect(dropBus || masterGain);
          s.start(0);
          return;
        }catch(err){}
      }
    }
    const a = dropAudios[dropIdx++ % dropAudios.length];
    if(!a) return;
    try{
      a.muted = muted; a.volume = muted ? 0 : Math.min(1, volume * 0.9);
      a.currentTime = 0;
      const p = a.play(); if(p && p.catch) p.catch(()=>{});
    }catch(err){}
  }

  function playBreath(){
    if(!audioReady) return;
    const now = audioCtx.currentTime, dur = 1.1;
    const src = audioCtx.createBufferSource(); src.buffer = noiseWhite;
    const bp = audioCtx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 0.6;
    bp.frequency.setValueAtTime(350, now);
    bp.frequency.linearRampToValueAtTime(1500, now+0.45);
    bp.frequency.linearRampToValueAtTime(400, now+dur);
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.13, now+0.2);
    g.gain.linearRampToValueAtTime(0.08, now+0.55);
    g.gain.exponentialRampToValueAtTime(0.0001, now+dur);
    src.connect(bp).connect(g).connect(masterGain);
    src.start(now); src.stop(now+dur);
  }

  // ---------- canvas setup ----------
  // 预渲染柔边画笔：擦除时用 drawImage 盖印，避免每帧创建渐变
  function buildBrush(){
    brushR = BRUSH();
    const size = Math.ceil(brushR * 2 * DPR);
    brushCanvas = document.createElement('canvas');
    brushCanvas.width = size;
    brushCanvas.height = size;
    const bc = brushCanvas.getContext('2d');
    bc.scale(DPR, DPR);
    const g = bc.createRadialGradient(brushR, brushR, 0, brushR, brushR, brushR);
    g.addColorStop(0, 'rgba(0,0,0,1)');
    g.addColorStop(0.45, 'rgba(0,0,0,.97)');
    g.addColorStop(0.75, 'rgba(0,0,0,.62)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    bc.fillStyle = g;
    bc.beginPath(); bc.arc(brushR, brushR, brushR, 0, Math.PI*2); bc.fill();
  }

  // 预渲染刮水器刀头：宽长条 + 四边柔化，擦除时按固定朝向盖印
  function buildSqueegee(){
    sqHalfW = Math.max(48, W * 0.26);
    sqHalfH = Math.max(10, W * 0.038);
    sqPad = Math.max(6, W * 0.03);
    const w = (sqHalfW + sqPad) * 2, h = (sqHalfH + sqPad) * 2;
    squeegeeCanvas = document.createElement('canvas');
    squeegeeCanvas.width = Math.ceil(w * DPR);
    squeegeeCanvas.height = Math.ceil(h * DPR);
    const bc = squeegeeCanvas.getContext('2d');
    bc.scale(DPR, DPR);
    const vg = bc.createLinearGradient(0, 0, 0, h);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(sqPad/h, 'rgba(0,0,0,1)');
    vg.addColorStop(1-sqPad/h, 'rgba(0,0,0,1)');
    vg.addColorStop(1, 'rgba(0,0,0,0)');
    bc.fillStyle = vg; bc.fillRect(0, 0, w, h);
    bc.globalCompositeOperation = 'destination-in';
    const hg = bc.createLinearGradient(0, 0, w, 0);
    hg.addColorStop(0, 'rgba(0,0,0,0)');
    hg.addColorStop(sqPad/w, 'rgba(0,0,0,1)');
    hg.addColorStop(1-sqPad/w, 'rgba(0,0,0,1)');
    hg.addColorStop(1, 'rgba(0,0,0,0)');
    bc.fillStyle = hg; bc.fillRect(0, 0, w, h);
  }

  // 雾层图与底图视频的猫脸对齐：照片相对视频略偏左，这里按画面比例做微小位移
  function drawCover(ctx, img, w, h, alignDx = 0, alignDy = 0){
    const ir = img.width / img.height, cr = w / h;
    let sx = 0, sy = 0, sw = img.width, sh = img.height;
    if(ir > cr){ sw = img.height * cr; sx = (img.width - sw)/2; }
    else { sh = img.width / cr; sy = (img.height - sh)/2; }
    // 让照片向右 / 向上移动：采样源区反向平移
    sx -= alignDx / w * sw;
    sy -= alignDy / h * sh;
    sx = Math.max(0, Math.min(img.width - sw, sx));
    sy = Math.max(0, Math.min(img.height - sh, sy));
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
  }

  // 自定义素材：cover 铺满 + 画幅缩放 zoom + 平移 pan（pan 以可移动范围的比例计）。
  // 底层绘制与雾层首帧合成共用本函数，保证擦开前后严格对齐。
  function drawMediaCover(ctx, media, w, h, zoom, panX, panY){
    const iw = media.videoWidth || media.naturalWidth || media.width;
    const ih = media.videoHeight || media.naturalHeight || media.height;
    if(!iw || !ih) return;
    let sw = iw, sh = ih;
    const ir = iw/ih, cr = w/h;
    if(ir > cr) sw = ih*cr; else sh = iw/cr;
    // zoom>1：从 cover 区域里再裁一块更小的源区放大
    sw /= zoom; sh /= zoom;
    const slackX = iw - sw, slackY = ih - sh;
    const sx = slackX/2 + panX*slackX/2;
    const sy = slackY/2 + panY*slackY/2;
    ctx.drawImage(media, sx, sy, sw, sh, 0, 0, w, h);
  }

  // 程序化磨砂雾层：半透明白纱 + 低频雾团 + 水汽水滴纹理。
  // 自定义场景与「动态」主题画面共用 —— 不含任何画面主体，所以不会和视频里的主体叠成重影。
  function paintSoftFog(c){
    const veil = c.createLinearGradient(0, 0, W, H);
    veil.addColorStop(0, 'rgba(248,251,253,.62)');
    veil.addColorStop(0.45, 'rgba(244,249,252,.55)');
    veil.addColorStop(1, 'rgba(237,245,250,.64)');
    c.fillStyle = veil;
    c.fillRect(0, 0, W, H);
    // 低频雾团：白纱有厚有薄，避免整块平涂的塑料感
    let fseed = 20261209;
    const frnd = () => { fseed = (fseed*1664525 + 1013904223) >>> 0; return fseed/4294967296; };
    c.save();
    c.filter = 'blur(' + Math.round(W*0.06) + 'px)';
    for(let i=0;i<16;i++){
      const bx = frnd()*W, by = frnd()*H, br = W*(0.18 + frnd()*0.24);
      const g = c.createRadialGradient(bx, by, 0, bx, by, br);
      g.addColorStop(0, 'rgba(252,254,255,' + (0.10 + frnd()*0.10).toFixed(3) + ')');
      g.addColorStop(1, 'rgba(252,254,255,0)');
      c.fillStyle = g;
      c.fillRect(bx-br, by-br, br*2, br*2);
    }
    c.restore();
    // 水汽与细水滴纹理：整幅平铺，不跟随视频内容
    if(vaporImg.complete && vaporImg.naturalWidth){
      c.save();
      c.globalAlpha = 0.94;
      c.drawImage(vaporImg, 0, 0, W, H);
      c.restore();
    }
  }

  function buildFogSource(){
    const c = fogSourceCtx;
    c.setTransform(DPR, 0, 0, DPR, 0, 0);
    c.clearRect(0, 0, W, H);
    if(customMode && customReady){
      // 自定义画面：半透明磨砂直接盖在整个视频上，视频在雾后面继续播放
      paintSoftFog(c);
      customFogReady = true;
    }else{
      const sc = scenes[sceneIndex];
      if(sc.live){
        // 「动态雾层 + 视频」：不叠固定雾图（会和画面里的主体错位成重影），
        // 改用与自定义场景相同的程序化磨砂，视频在雾后面照常播放。
        paintSoftFog(c);
      }else{
        drawCover(c, beforeImg, W, H, W * sc.dx, H * sc.dy);
      }
    }

    // 额外的冷凝磨砂层
    const grad = c.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, 'rgba(226,238,245,.16)');
    grad.addColorStop(0.5, 'rgba(232,242,248,.08)');
    grad.addColorStop(1, 'rgba(220,234,242,.20)');
    c.fillStyle = grad;
    c.fillRect(0, 0, W, H);

    // 静态凝结小水珠
    let seed = 20261207;
    const rnd = () => { seed = (seed*1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    const count = Math.round(W * H / 8500);
    for(let i=0;i<count;i++){
      const x = rnd()*W, y = rnd()*H, r = 0.6 + rnd()*2.2;
      c.beginPath(); c.arc(x, y, r, 0, Math.PI*2);
      c.fillStyle = 'rgba(255,255,255,' + (0.08 + rnd()*0.2).toFixed(3) + ')';
      c.fill();
      c.beginPath(); c.arc(x - r*0.32, y - r*0.32, r*0.4, 0, Math.PI*2);
      c.fillStyle = 'rgba(255,255,255,.45)'; c.fill();
    }
  }

  function newRunner(y){
    const sx = 24 + Math.random()*(W-48);
    return {
      x: sx,
      baseX: sx,
      y: (y === undefined ? -20 : y),
      r: 2.5 + Math.random()*4,
      speed: 16 + Math.random()*50,
      // 全程横向偏移仅几十像素，保证以竖直下落为主
      drift: (Math.random()-0.5)*46
    };
  }

  function resize(){
    // LITE（受限容器 / 老内核）：Chrome 61 不认 min() 与 aspect-ratio，
    // 直接用像素把画幅铺满整屏，任何内核都拿到正确尺寸、也不会留出下方空白。
    // 主站（LITE=null）不执行，仍走 CSS 的 2:3 画框。
    if(LITE){
      const vw = window.innerWidth || document.documentElement.clientWidth;
      const vh = window.innerHeight || document.documentElement.clientHeight;
      if(vw > 0 && vh > 0){
        const host = frame.parentElement;
        if(host) host.style.padding = '0';
        frame.style.width = Math.round(vw) + 'px';
        frame.style.height = Math.round(vh) + 'px';
        frame.style.borderRadius = '0';
        frame.style.boxShadow = 'none';
      }
    }
    if(!imagesReady && !customMode) return;
    // 「动态」场景的雾层是程序化生成的，不依赖起雾图，不必等图加载
    const needFogImg = !customMode && !scenes[sceneIndex].live;
    if(needFogImg && (!beforeImg || !beforeImg.complete || !beforeImg.naturalWidth)) return;
    const rect = frame.getBoundingClientRect();
    if(!rect.width || !rect.height) return;
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.round(rect.width);
    H = Math.round(rect.height);

    [customCanvas, fogCanvas, fxCanvas].forEach(cv => {
      cv.width = Math.round(W*DPR); cv.height = Math.round(H*DPR);
    });
    customCtx.setTransform(DPR, 0, 0, DPR, 0, 0);
    fogCtx.setTransform(DPR, 0, 0, DPR, 0, 0);
    fxCtx.setTransform(DPR, 0, 0, DPR, 0, 0);
    fogSource.width = Math.round(W*DPR);
    fogSource.height = Math.round(H*DPR);

    buildFogSource();
    buildBrush();
    buildSqueegee();
    resetFog();
    runners = [];
    for(let i=0;i<4;i++) runners.push(newRunner(Math.random()*H));
    sparkles = [];
    ripples = [];
    strokePoints = [];
    positionExportFab();
  }

  function resetFog(){
    fogCtx.save();
    fogCtx.setTransform(1,0,0,1,0,0);
    fogCtx.clearRect(0,0,fogCanvas.width,fogCanvas.height);
    fogCtx.restore();
    fogCtx.drawImage(fogSource, 0, 0, W, H);
    grid.fill(0); clearedCount = 0;
    updateProgress();
  }

  function updateProgress(){
    const pct = Math.round(clearedCount / grid.length * 100);
    if(pct === lastPct) return;
    lastPct = pct;
    progressFill.style.transform = 'scaleX(' + (pct/100) + ')';
    progressText.textContent = pct + '%';
    if(audioReady){
      const t = audioCtx.currentTime;
      purrMaster.gain.setTargetAtTime(!customMode && !customAudition && themeIndex === 0 ? Math.min(0.15, pct/100*0.17) : 0, t, 0.5);
      ambientFilter.frequency.setTargetAtTime(520 + pct*6, t, 0.8);
    }
  }

  function markGrid(x, y, r){
    const cw = W/GRID_W, ch = H/GRID_H;
    const x0 = Math.max(0, Math.floor((x-r)/cw)), x1 = Math.min(GRID_W-1, Math.floor((x+r)/cw));
    const y0 = Math.max(0, Math.floor((y-r)/ch)), y1 = Math.min(GRID_H-1, Math.floor((y+r)/ch));
    for(let gy=y0; gy<=y1; gy++){
      for(let gx=x0; gx<=x1; gx++){
        const idx = gy*GRID_W + gx;
        if(grid[idx]) continue;
        const cx = (gx+0.5)*cw, cy = (gy+0.5)*ch;
        if(Math.hypot(cx-x, cy-y) <= r*0.92){ grid[idx] = 1; clearedCount++; }
      }
    }
    progressDirty = true;
  }

  // 擦除采用预渲染画笔盖印，比逐点创建径向渐变快得多
  function eraseSegment(x0, y0, x1, y1){
    if(squeegeeOn){ eraseSqueegee(x0, y0, x1, y1); return; }
    const r = brushR;
    const dist = Math.hypot(x1-x0, y1-y0);
    const steps = Math.max(1, Math.ceil(dist / (r*0.5)));
    fogCtx.save();
    fogCtx.globalCompositeOperation = 'destination-out';
    for(let i=0;i<=steps;i++){
      const t = i/steps;
      const x = x0 + (x1-x0)*t, y = y0 + (y1-y0)*t;
      fogCtx.drawImage(brushCanvas, x-r, y-r, r*2, r*2);
      markGrid(x, y, r);
    }
    fogCtx.restore();
  }

  // 标记固定朝向的宽矩形覆盖到的网格，供清晰度统计
  function markBladeGrid(cx, cy, angle){
    const cw = W/GRID_W, ch = H/GRID_H;
    const reach = Math.hypot(sqHalfW, sqHalfH);
    const x0 = Math.max(0, Math.floor((cx-reach)/cw)), x1 = Math.min(GRID_W-1, Math.ceil((cx+reach)/cw));
    const y0 = Math.max(0, Math.floor((cy-reach)/ch)), y1 = Math.min(GRID_H-1, Math.ceil((cy+reach)/ch));
    const cos = Math.cos(angle), sin = Math.sin(angle);
    for(let gy=y0; gy<=y1; gy++){
      for(let gx=x0; gx<=x1; gx++){
        const idx = gy*GRID_W + gx;
        if(grid[idx]) continue;
        const dx = (gx+0.5)*cw - cx, dy = (gy+0.5)*ch - cy;
        // 旋转到刀头局部坐标，判断是否落在矩形内（留出柔边容差）
        const lx = dx*cos + dy*sin, ly = -dx*sin + dy*cos;
        if(Math.abs(lx) <= sqHalfW*0.96 && Math.abs(ly) <= sqHalfH*0.96){ grid[idx] = 1; clearedCount++; }
      }
    }
  }

  // 刮水器：沿拖动方向盖印一串宽矩形。刀头角度由本次拖动主轴决定（竖直/水平两档），拖動中不变
  function eraseSqueegee(x0, y0, x1, y1){
    const dx = x1-x0, dy = y1-y0;
    const dist = Math.hypot(dx, dy);
    const angle = sqAngle;
    const steps = Math.max(1, Math.ceil(dist / (sqHalfH*0.9)));
    fogCtx.save();
    fogCtx.globalCompositeOperation = 'destination-out';
    for(let i=0;i<=steps;i++){
      const t = i/steps;
      const x = x0 + dx*t, y = y0 + dy*t;
      fogCtx.save();
      fogCtx.translate(x, y);
      fogCtx.rotate(angle);
      fogCtx.drawImage(squeegeeCanvas, -(sqHalfW+sqPad), -(sqHalfH+sqPad), (sqHalfW+sqPad)*2, (sqHalfH+sqPad)*2);
      fogCtx.restore();
      markBladeGrid(x, y, angle);
    }
    fogCtx.restore();
    progressDirty = true;
  }

  function getPos(e){
    const r = frame.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  function isInteractiveArea(x, y){
    const nx = x/W, ny = y/H;
    // 猫猫主题点在猫脸附近；其余主题（含自定义画面）整幅都可互动
    const isCat = !customMode && themeIndex === 0;
    const cx = isCat ? 0.52 : 0.5, cy = isCat ? 0.30 : 0.46;
    const rx = isCat ? 0.34 : 0.52, ry = isCat ? 0.27 : 0.5;
    const dx = (nx - cx)/rx, dy = (ny - cy)/ry;
    return dx*dx + dy*dy <= 1;
  }

  function localClarity(x, y){
    const cw = W/GRID_W, ch = H/GRID_H;
    const gx = Math.floor(x/cw), gy = Math.floor(y/ch);
    let total = 0, done = 0;
    for(let j=gy-4; j<=gy+4; j++){
      for(let i=gx-4; i<=gx+4; i++){
        if(i<0 || j<0 || i>=GRID_W || j>=GRID_H) continue;
        total++; if(grid[j*GRID_W+i]) done++;
      }
    }
    return total ? done/total : 0;
  }

  // 触碰小猫：柔和抚摸声 + 轻轻上扬的呼噜 + 爱心 + 呼噜气泡
  function spawnHearts(x, y){
    for(let i=0;i<5;i++){
      const h = document.createElement('div');
      h.className = 'heart'; h.textContent = '♥';
      h.style.left = (x + (Math.random()-0.5)*44) + 'px';
      h.style.top = (y + (Math.random()-0.5)*22) + 'px';
      h.style.fontSize = (14 + Math.random()*14) + 'px';
      h.style.setProperty('--dx', ((Math.random()-0.5)*90) + 'px');
      h.style.setProperty('--dur', (1.1 + Math.random()*0.7) + 's');
      heartsLayer.appendChild(h);
      setTimeout(() => h.remove(), 2200);
    }
  }

  const CAT_LINES = ['呼噜呼噜~', 'miao~', '喵呜', 'meow'];
  const GARDEN_LINES = ['叮~', '好运袭来！', 'ding~'];
  const SNOW_LINES = ['呼~', '不冷啦~', '唰~'];
  const DREAM_LINES = ['啵~', 'bo~'];
  const STAR_PATH = 'M12 1.5c1.4 6.4 4.1 9.1 10.5 10.5C16.1 13.4 13.4 16.1 12 22.5 10.6 16.1 7.9 13.4 1.5 12 7.9 10.6 10.6 7.9 12 1.5z';
  const FLOWER_PATH = 'M12 9.4c1.6-3.6 6.4-3.6 6.4.8 0 2.3-2.2 3.6-4.4 3.4 3.6 1.6 3.6 6.4-.8 6.4-2.3 0-3.6-2.2-3.4-4.4-1.6 3.6-6.4 3.6-6.4-.8 0-2.3 2.2-3.6 4.4-3.4-3.6-1.6-3.6-6.4.8-6.4 2.3 0 3.6 2.2 3.4 4.4z';

  // 梦核主题：四芒星代替爱心
  function spawnStars(x, y){
    for(let i=0;i<6;i++){
      const s = document.createElement('div');
      s.className = 'star';
      s.innerHTML = '<svg viewBox="0 0 24 24" width="' + (14 + Math.random()*14).toFixed(0) + '" height="' + (14 + Math.random()*14).toFixed(0) + '" aria-hidden="true"><path d="' + STAR_PATH + '" fill="currentColor"/></svg>';
      s.style.left = (x + (Math.random()-0.5)*52) + 'px';
      s.style.top = (y + (Math.random()-0.5)*24) + 'px';
      s.style.setProperty('--dx', ((Math.random()-0.5)*108) + 'px');
      s.style.setProperty('--dur', (1 + Math.random()*0.7).toFixed(2) + 's');
      starsLayer.appendChild(s);
      setTimeout(() => s.remove(), 2200);
    }
  }

  // 花园主题：五瓣花朵代替原来的四芒星
  function spawnFlowers(x, y){
    const sz = (14 + Math.random()*14).toFixed(0);
    for(let i=0;i<6;i++){
      const s = document.createElement('div');
      s.className = 'flower';
      s.innerHTML = '<svg viewBox="0 0 24 24" width="' + sz + '" height="' + sz + '" aria-hidden="true"><path d="' + FLOWER_PATH + '" fill="currentColor"/><circle cx="12" cy="12" r="1.9" fill="var(--bubble-bg)"/></svg>';
      s.style.left = (x + (Math.random()-0.5)*52) + 'px';
      s.style.top = (y + (Math.random()-0.5)*24) + 'px';
      s.style.setProperty('--dx', ((Math.random()-0.5)*108) + 'px');
      s.style.setProperty('--dur', (1 + Math.random()*0.7).toFixed(2) + 's');
      flowersLayer.appendChild(s);
      setTimeout(() => s.remove(), 2200);
    }
  }

  // 冬日主题：飘落的小雪花代替爱心与四芒星
  function spawnSnow(x, y){
    for(let i=0;i<6;i++){
      const s = document.createElement('div');
      s.className = 'snowflake';
      s.textContent = '❄︎';
      s.style.fontSize = (16 + Math.random()*16).toFixed(0) + 'px';
      s.style.left = (x + (Math.random()-0.5)*52) + 'px';
      s.style.top = (y + (Math.random()-0.5)*24) + 'px';
      s.style.setProperty('--dx', ((Math.random()-0.5)*110) + 'px');
      s.style.setProperty('--dy', (48 + Math.random()*70).toFixed(0) + 'px');
      s.style.setProperty('--dur', (1.1 + Math.random()*0.8).toFixed(2) + 's');
      snowLayer.appendChild(s);
      setTimeout(() => s.remove(), 2200);
    }
  }

  function reactAt(x, y){
    playDrop();
    // 自定义场景只飘爱心，不弹文字气泡
    if(!customMode){
      const lines = themeIndex === 0 ? CAT_LINES : themeIndex === 1 ? SNOW_LINES : themeIndex === 2 ? DREAM_LINES : GARDEN_LINES;
      bubble.textContent = lines[Math.floor(Math.random()*lines.length)];
      const bw = bubble.offsetWidth || 96;
      bubble.style.left = Math.max(bw/2 + 8, Math.min(W - bw/2 - 8, x)) + 'px';
      bubble.style.top = Math.max(58, y - 24) + 'px';
      bubble.classList.remove('show'); void bubble.offsetWidth; bubble.classList.add('show');
    }
    if(customMode || themeIndex === 0) spawnHearts(x, y);
    else if(themeIndex === 1) spawnSnow(x, y);
    else if(themeIndex === 2) spawnStars(x, y);
    else spawnFlowers(x, y);
    ripples.push({ x:x, y:y, r:6, life:0.7 });
  }

  function startRefog(duration, silent){
    if(!started) return;
    if(!silent) playBreath();
    refogging = true; refogT = 0; refogDur = duration || 900; refogPrev = 0;
    refogPct = Math.max(0, lastPct); // 记住回雾前的进度，让数字跟着雾一起退回 0
    grid.fill(0); clearedCount = 0; updateProgress();
  }

  // ---------- interaction ----------
  // 禁止浏览器原生拖拽/长按选择，否则 pointer 事件会被 pointercancel 中断
  frame.addEventListener('dragstart', e => e.preventDefault());
  frame.addEventListener('contextmenu', e => e.preventDefault());

  frame.addEventListener('pointerdown', e => {
    if(!started) return;
    if(e.pointerType === 'mouse' && e.button !== 0) return; // 仅响应鼠标左键
    if(e.target.closest('.hud, .restore, .start')) return;
    e.preventDefault();
    pointerDown = true;
    refogging = false; idleRefogging = false;
    const p = getPos(e);
    lastX = downX = lastStrokeX = p.x; lastY = downY = lastStrokeY = p.y;
    strokePoints.length = 0;
    lastMoveTime = performance.now(); movedDist = 0;
    lastInteraction = performance.now();
    sqAngleLocked = false;
    try { frame.setPointerCapture(e.pointerId); } catch(err){}
    eraseSegment(p.x, p.y, p.x, p.y);
    // 不在按下瞬间放擦除声：轻点小猫时只应有水滴声，不该混进擦玻璃的沙沙声
  });

  // 记录轨迹点，实际擦除放到 requestAnimationFrame 里按帧合并，跟随手指更顺滑
  frame.addEventListener('pointermove', e => {
    const p = getPos(e);
    // 刮水器开启时握持点跟随指针显示写实刀头
    if(squeegeeOn){
      hoverX = p.x; hoverY = p.y; hoverSeen = true;
      // 本次拖动的角度在按下后的第一段位移锁定：横拖→竖直刀头，竖拖→水平刀头，避免逐帧乱晃
      if(pointerDown && !sqAngleLocked){
        const ax = Math.abs(p.x - downX), ay = Math.abs(p.y - downY);
        if(Math.hypot(ax, ay) > 10){
          sqAngle = ax >= ay ? SQ_ANGLE_V : SQ_ANGLE_H;
          sqAngleLocked = true;
        }
      }
    }
    if(!pointerDown) return;
    const now = performance.now();
    const dt = Math.max(1, now - lastMoveTime);
    const speed = Math.hypot(p.x-lastX, p.y-lastY)/dt*1000;
    movedDist += Math.hypot(p.x-lastX, p.y-lastY);
    strokePoints.push(p);
    if(now - lastWipeSound > 55){ playWipe(Math.min(speed, 2400)); lastWipeSound = now; }
    lastX = p.x; lastY = p.y; lastMoveTime = now; lastInteraction = now;
  });

  function endPointer(e){
    if(!pointerDown) return;
    pointerDown = false;
    // 收尾时把尚未处理的轨迹点补完，避免抬手丢失最后一段
    if(strokePoints.length){
      let px = lastStrokeX, py = lastStrokeY;
      for(const pt of strokePoints){ eraseSegment(px, py, pt.x, pt.y); px = pt.x; py = pt.y; }
      lastStrokeX = px; lastStrokeY = py;
      strokePoints.length = 0;
      progressDirty = true;
    }
    // 手指比鼠标抖，触摸放宽到 16px，避免轻点小猫时被判成"擦玻璃"而不触发互动
    const tapLimit = (e && e.pointerType === 'touch') ? 16 : 10;
    if(e && movedDist < tapLimit){
      const p = getPos(e);
      if(isInteractiveArea(p.x, p.y) && localClarity(p.x, p.y) > 0.22) reactAt(p.x, p.y);
    }
  }
  frame.addEventListener('pointerup', endPointer);
  frame.addEventListener('pointercancel', () => { pointerDown = false; });
  frame.addEventListener('pointerleave', () => { hoverSeen = false; });

  // ---------- controls ----------
  // 动效收敛：不再注入涟漪/入场/tick 等装饰动效，
  // 交互反馈只由 CSS 状态变化承担（hover 变深、按下 1px 下沉、状态光晕）。


  // ---------- 自定义画面：导入 / 画幅调整 / 进出模式 ----------
  function releaseUrl(url){ if(url){ try{ URL.revokeObjectURL(url); }catch(err){} } }

  function openCustomModal(){
    if(!started){ /* 首页时保持开始层在底下，弹窗 z-index 更高即可 */ }
    cropError.textContent = '';
    cropZoom.value = '100'; cropZoomVal.textContent = '100%';
    cropZoomTmp = 1; cropPanXTmp = 0; cropPanYTmp = 0;
    cropPointers.clear(); cropDrag = null; cropPinch = null;
    stopCropPreviewLoop();
    customModal.classList.add('open');
    // 点开自定义就切到白噪音：预置视频（猫叫）、雨声、烛火全部停下
    customAudition = true;
    allVideos.forEach(v => { try{ v.pause(); }catch(err){} v.muted = true; });
    applyVolume();
  }
  function closeCustomModal(){
    customModal.classList.remove('open');
    stopCropPreviewLoop();
    // 取消时丢弃未确认的临时素材
    if(cropUrl && cropUrl !== customUrl){ releaseUrl(cropUrl); cropUrl = ''; }
    cropMedia = null; cropReady = false; cropDrag = null; cropPinch = null;
    cropPointers.clear();
    // 没进入自定义场景（是取消）：恢复当前主题的原声与雨声
    if(!customMode){
      customAudition = false;
      if(started){
        allVideos.forEach(v => { v.muted = v !== baseVideo ? true : muted; });
        try{ const p = baseVideo.play(); if(p && p.catch) p.catch(()=>{}); }catch(err){}
      }
      applyVolume();
    }
  }

  function handlePickedFile(file){
    cropError.textContent = '';
    if(!file){ return; }
    const isVideo = /^video\//.test(file.type);
    const isImage = /^image\//.test(file.type);
    if(!isVideo && !isImage){ cropError.textContent = '请选择图片或视频文件'; return; }
    let media;
    if(isVideo){
      media = document.createElement('video');
      media.playsInline = true; media.preload = 'auto'; media.muted = true; media.autoplay = true;
      media.setAttribute('playsinline', ''); media.setAttribute('webkit-playsinline', '');
    }else{
      media = new Image();
    }
    const url = URL.createObjectURL(file);
    const ok = () => {
      if(isVideo && media.duration && media.duration > 10.5){
        cropError.textContent = '视频请控制在 10 秒以内';
        releaseUrl(url);
        return;
      }
      if(cropUrl && cropUrl !== customUrl) releaseUrl(cropUrl);
      cropUrl = url;
      cropMedia = media; cropKind = isVideo ? 'video' : 'image';
      cropReady = true;
      cropHint.textContent = isVideo ? '视频循环播放 · 单指拖动 / 双指缩放' : '单指拖动 · 双指捏合缩放';
      // 预览里就让视频真正循环播放，用户能看清动起来的效果（静音，声音交给白噪音）
      if(isVideo){
        media.loop = true; media.muted = true;
        const vp = media.play(); if(vp && vp.catch) vp.catch(()=>{});
        startCropPreviewLoop();
      }
      renderCropPreview();
    };
    const fail = () => { cropError.textContent = '无法读取该文件，请换一个试试'; releaseUrl(url); };
    if(isVideo){
      media.addEventListener('loadedmetadata', ok, {once:true});
      media.addEventListener('error', fail, {once:true});
      media.src = url; media.load();
    }else{
      media.onload = ok; media.onerror = fail; media.src = url;
    }
  }

  function renderCropPreview(){
    const r = cropCanvas.getBoundingClientRect();
    if(!r.width || !r.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cw = Math.round(r.width*dpr), ch = Math.round(r.height*dpr);
    // 只在尺寸变化时重建画布，避免逐帧重设尺寸带来的清空与开销
    if(cropCanvas.width !== cw || cropCanvas.height !== ch){
      cropCanvas.width = cw; cropCanvas.height = ch;
    }
    cropCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cropCtx.clearRect(0, 0, r.width, r.height);
    if(cropReady && cropMedia){
      drawMediaCover(cropCtx, cropMedia, r.width, r.height, cropZoomTmp, cropPanXTmp, cropPanYTmp);
    }else{
      cropCtx.fillStyle = 'rgba(255,255,255,.05)';
      cropCtx.fillRect(0, 0, r.width, r.height);
    }
  }

  // 视频预览必须逐帧重绘：视频元素不会自动把画面推到画布上，
  // 只在拖动/缩放时画一次的话，选完文件后框里会一直空着（真机上尤其明显）。
  let cropRaf = 0;
  function cropPreviewTick(){
    cropRaf = 0;
    if(!customModal.classList.contains('open') || cropKind !== 'video' || !cropReady) return;
    renderCropPreview();
    cropRaf = requestAnimationFrame(cropPreviewTick);
  }
  function startCropPreviewLoop(){
    if(cropRaf) return;
    cropRaf = requestAnimationFrame(cropPreviewTick);
  }
  function stopCropPreviewLoop(){
    if(cropRaf){ cancelAnimationFrame(cropRaf); cropRaf = 0; }
  }

  // 画幅手势：单指拖动平移，双指捏合缩放；pan 以可移动范围的比例计，限制在 -1..1
  function cropPointerPos(e){
    const r = cropCanvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top, w: r.width, h: r.height };
  }
  function syncCropZoomUI(){
    const pct = Math.round(cropZoomTmp * 100);
    const clamped = Math.max(100, Math.min(260, pct));
    cropZoom.value = String(clamped);
    cropZoomVal.textContent = clamped + '%';
  }
  function cropTwoPointers(){
    const pts = Array.from(cropPointers.values());
    if(pts.length < 2) return null;
    const a = pts[0], b = pts[1];
    return {
      dist: Math.hypot(a.x - b.x, a.y - b.y),
      midX: (a.x + b.x) / 2,
      midY: (a.y + b.y) / 2,
      w: (a.w + b.w) / 2,
      h: (a.h + b.h) / 2
    };
  }
  function beginCropPinch(){
    const t = cropTwoPointers();
    if(!t || t.dist < 1) return;
    cropPinch = { dist: t.dist, midX: t.midX, midY: t.midY, w: t.w, h: t.h, zoom: cropZoomTmp, panX: cropPanXTmp, panY: cropPanYTmp };
    cropDrag = null;
  }
  cropCanvas.addEventListener('pointerdown', e => {
    if(!cropReady) return;
    e.preventDefault();
    const p = cropPointerPos(e);
    cropPointers.set(e.pointerId, p);
    try{ cropCanvas.setPointerCapture(e.pointerId); }catch(err){}
    if(cropPointers.size === 1){
      cropPinch = null;
      cropDrag = { x: p.x, y: p.y, panX: cropPanXTmp, panY: cropPanYTmp };
    }else if(cropPointers.size === 2){
      beginCropPinch();
    }
  });
  cropCanvas.addEventListener('pointermove', e => {
    if(!cropReady || !cropPointers.has(e.pointerId)) return;
    e.preventDefault();
    const p = cropPointerPos(e);
    cropPointers.set(e.pointerId, p);
    if(cropPointers.size >= 2 && cropPinch){
      const t = cropTwoPointers();
      if(t && cropPinch.dist > 1){
        cropZoomTmp = Math.max(1, Math.min(2.6, cropPinch.zoom * (t.dist / cropPinch.dist)));
        cropPanXTmp = Math.max(-1, Math.min(1, cropPinch.panX - (t.midX - cropPinch.midX) / t.w * 2));
        cropPanYTmp = Math.max(-1, Math.min(1, cropPinch.panY - (t.midY - cropPinch.midY) / t.h * 2));
        syncCropZoomUI();
        renderCropPreview();
      }
      return;
    }
    if(cropDrag){
      // 拖动方向与画面移动方向一致：源区采样反向，所以 pan 取反
      cropPanXTmp = Math.max(-1, Math.min(1, cropDrag.panX - (p.x - cropDrag.x) / p.w * 2));
      cropPanYTmp = Math.max(-1, Math.min(1, cropDrag.panY - (p.y - cropDrag.y) / p.h * 2));
      renderCropPreview();
    }
  });
  function endCropPointer(e){
    cropPointers.delete(e.pointerId);
    try{ cropCanvas.releasePointerCapture(e.pointerId); }catch(err){}
    if(cropPointers.size === 1){
      const remain = Array.from(cropPointers.values())[0];
      cropPinch = null;
      cropDrag = { x: remain.x, y: remain.y, panX: cropPanXTmp, panY: cropPanYTmp };
    }else if(cropPointers.size === 0){
      cropDrag = null; cropPinch = null;
    }else{
      beginCropPinch();
    }
  }
  cropCanvas.addEventListener('pointerup', endCropPointer);
  cropCanvas.addEventListener('pointercancel', endCropPointer);
  cropZoom.addEventListener('input', () => {
    cropZoomTmp = Number(cropZoom.value)/100;
    cropZoomVal.textContent = cropZoom.value + '%';
    renderCropPreview();
  });

  // 确认使用：把临时素材切换为正式素材，进入自定义模式并重新起雾
  function useCustomMedia(){
    if(!cropReady || !cropMedia){ cropError.textContent = '请先选择一个图片或视频'; return; }
    // 弹窗里的预览元素稍后要丢弃，先存下来（cropMedia 下面会被置空）
    const tempMedia = cropKind === 'video' ? cropMedia : null;
    // 释放上一份正式素材
    if(customVideo) { try{ customVideo.pause(); }catch(err){} customVideo.removeAttribute('src'); customVideo.load(); }
    if(customUrl) releaseUrl(customUrl);
    customUrl = cropUrl; cropUrl = '';
    customMedia = cropMedia; customKind = cropKind;
    customZoom = cropZoomTmp; customPanX = cropPanXTmp; customPanY = cropPanYTmp;
    customReady = true; customFogReady = false;
    cropMedia = null; cropReady = false; cropDrag = null; cropPinch = null;
    cropPointers.clear();

    customMode = true;
    customAudition = false;
    noiseLine.classList.remove('hidden');
    exportBtn.classList.remove('hidden');
    requestAnimationFrame(positionExportFab);   // 白噪音行出现后底部控件变高，重新量一次落点
    customCanvas.style.display = 'block';
    // 隐藏所有预置视频，避免声音叠加
    allVideos.forEach(v => { try{ v.pause(); }catch(err){} v.classList.remove('active'); v.muted = true; });
    customImage.style.display = 'none'; customVideo.style.display = 'none';
    if(customKind === 'video'){
      // 弹窗里的临时元素只用于预览；正式播放必须交给 #customVideo，
      // 并且绘制也用同一个元素 —— 画一个已暂停的副本就会出现「视频不动」。
      const cropEl = tempMedia;
      customVideo.src = customUrl; customVideo.loop = true; customVideo.muted = true;
      customVideo.volume = 0;
      customVideo.style.display = 'block';
      customVideo.load();
      customMedia = customVideo;
      const kick = () => {
        if(!customMode || customKind !== 'video') return;
        try{ const p = customVideo.play(); if(p && p.catch) p.catch(()=>{}); }catch(err){}
        // 第一帧真正解码出来后再合成雾层，否则雾层会是空白
        if(imagesReady && customVideo.readyState >= 2){
          buildFogSource();
          if(clearedCount === 0) resetFog();
        }
      };
      customVideo.addEventListener('loadeddata', kick, {once:true});
      kick();
      if(cropEl && cropEl !== customVideo){
        try{ cropEl.pause(); }catch(err){}
        try{ cropEl.removeAttribute('src'); cropEl.load(); }catch(err){}
      }
    }else{
      // 图片：绘制源用 #customImage 本身（cropMedia 已在上面清空，不能再用）
      customImage.src = customUrl;
      customMedia = customImage;
    }
    // HUD 同步：显示自定义标题、隐藏主题按钮
    themeTitle.innerHTML = '自定义雾窗场景<small>Foggy window · custom</small>';
    sceneSwitch.innerHTML = '';
    sceneSwitch.style.display = 'none';
    themeNextBtn.style.display = '';
    themeNextBtn.textContent = '返回主题';
    themeNextBtn.setAttribute('aria-label', '返回四主题');
    bubble.classList.remove('show');
    closeCustomModal();
    applyVolume();
    if(imagesReady){
      resize();
      if(customVideo && customKind === 'video'){ try{ const p = customVideo.play(); if(p && p.catch) p.catch(()=>{}); }catch(err){} }
    }
    // 从首页导入时游戏尚未开始：用这次真实手势一并解锁音频、显示 HUD
    if(!started) begin();
    lastInteraction = performance.now();
  }

  // 退出自定义模式，回到四主题当前主题
  function exitCustomMode(){
    if(!customMode) return;
    customMode = false; customReady = false; customFogReady = false;
    customAudition = false;
    homeMode = false;
    noiseLine.classList.add('hidden');
    exportBtn.classList.add('hidden');
    closeExportModal();
    try{ customVideo.pause(); }catch(err){}
    customVideo.removeAttribute('src'); customVideo.load(); customImage.removeAttribute('src');
    if(customUrl){ releaseUrl(customUrl); customUrl = ''; }
    customMedia = null;
    customCanvas.style.display = 'none';
    customCtx.clearRect(0, 0, W, H);
    sceneSwitch.style.display = '';
    themeNextBtn.style.display = '';
    renderSceneButtons();
    applyScene(0);
    themeTitle.innerHTML = THEMES[themeIndex].title + '<small>' + THEMES[themeIndex].subtitle + '</small>';
    applyVolume();
  }

  // 首页画面切换：按猫咪品种命名
  function applyScene(index){
    if(index < 0 || index >= scenes.length) return;
    sceneIndex = index;
    beforeImg = beforeImgs[index];
    baseVideo = baseVideos[index];
    allVideos.forEach(v => {
      v.classList.toggle('active', v === baseVideo);
      if(v !== baseVideo){ try{ v.pause(); }catch(err){} }
      v.muted = v === baseVideo ? muted : true;
      v.volume = muted ? 0 : volume;
    });
    // 烛火声随金渐层场景开启，切走时静音，始终不抢占雨声
    if(candleViaBuffer){
      try{ candleAudio.muted = true; }catch(err){}
      if(candleGainNode) candleGainNode.gain.setTargetAtTime(candleOn() && !muted ? CANDLE_LEVEL : 0, audioCtx.currentTime, 0.05);
    }else{
      candleAudio.muted = muted || !candleOn();
      candleAudio.volume = candleOn() ? Math.min(1, volume * CANDLE_LEVEL) : 0;
      if(candleOn()){ try{ const cp = candleAudio.play(); if(cp && cp.catch) cp.catch(()=>{}); }catch(err){} }
      else { try{ candleAudio.pause(); }catch(err){} }
    }
    // 切换画面时清掉上一场景残留的气泡，新场景重新起雾后再触发
    bubble.classList.remove('show');
    document.querySelectorAll('.scene-btn').forEach((b,i)=>b.classList.toggle('on', i===index));
    if(imagesReady){
      resize();
      if(started){ try{ const p = baseVideo.play(); if(p && p.catch) p.catch(()=>{}); }catch(err){} }
    }
  }
  // 画面按钮：按当前主题生成，始终是「图标 + 名称」，不显示编号
  function renderSceneButtons(){
    sceneSwitch.innerHTML = '';
    scenes.forEach((sc, i) => {
      const btn = document.createElement('button');
      btn.className = 'scene-btn' + (i === sceneIndex ? ' on' : '');
      btn.type = 'button';
      btn.dataset.scene = String(i);
      btn.innerHTML = ALL_ICONS[sc.icon] + sc.name;
      const stop = e => e.stopPropagation();
      btn.addEventListener('pointerdown', stop);
      btn.addEventListener('touchstart', stop, {passive:true});
      btn.addEventListener('keydown', stop);
      btn.addEventListener('click', e => { e.stopPropagation(); applyScene(i); });
      sceneSwitch.appendChild(btn);
    });
    sceneSwitch.setAttribute('aria-label', '选择' + THEMES[themeIndex].name + '画面');
    // 只有一个主题时（LITE 包）没有「下一个主题」可去，直接收起按钮
    if(THEMES.length < 2){ themeNextBtn.style.display = 'none'; return; }
    const nextName = THEMES[(themeIndex + 1) % THEMES.length].name;
    themeNextBtn.textContent = '前往' + nextName;
    themeNextBtn.setAttribute('aria-label', '前往' + nextName + '主题');
  }

  // 主题资源按需加载：首屏只下载猫猫主题，切到花园时再取那六套
  function ensureThemeLoaded(ti, cb){
    if(themeLoaded[ti] === 2){ if(cb) cb(); return; }
    if(themeLoaded[ti] === 1){ themeWaiters[ti].push(cb); return; }
    themeLoaded[ti] = 1; themeWaiters[ti] = [cb].filter(Boolean);
    const list = THEMES[ti].scenes;
    let need = list.length * 2, done = 0;
    const one = () => {
      if(++done < need) return;
      themeLoaded[ti] = 2;
      themeWaiters[ti].forEach(f => { if(f) f(); });
      themeWaiters[ti] = [];
    };
    list.forEach((sc, i) => {
      const img = beforeImgsByTheme[ti][i];
      if(!img.getAttribute('src')){
        img.addEventListener('load', one, {once:true});
        img.addEventListener('error', one, {once:true});
        img.src = sc.fog;
      }else one();
      const v = videosByTheme[ti][i];
      if(!v.dataset.loaded){
        const mark = () => { v.dataset.loaded = '1'; one(); };
        v.addEventListener('loadeddata', mark, {once:true});
        v.addEventListener('error', mark, {once:true});
        v.src = v.dataset.src || sc.video;
        v.load();
      }else one();
    });
  }
  const themeWaiters = [[],[],[],[]];

  function selectTheme(ti){
    if(!Number.isFinite(ti) || ti === themeIndex || ti < 0 || ti >= THEMES.length) return;
    themeIndex = ti;
    scenes = THEMES[ti].scenes;
    beforeImgs = beforeImgsByTheme[ti];
    baseVideos = videosByTheme[ti];
    sceneIndex = 0;
    beforeImg = beforeImgs[0];
    baseVideo = baseVideos[0];

    const t = THEMES[ti];
    themeSwitch.dataset.theme = String(ti);
    themeSwitch.querySelectorAll('.theme-btn').forEach(b => b.classList.toggle('on', Number(b.dataset.theme) === ti));
    startTitle.textContent = t.title;
    startDesc.innerHTML = t.desc;
    startPreview.style.backgroundImage = 'url(' + t.scenes[0].fog + ')';
    startOverlay.classList.toggle('winter', ti === 1);
    startOverlay.classList.toggle('dream', ti === 2);
    startOverlay.classList.toggle('garden', ti === 3);
    themeTitle.innerHTML = t.title + '<small>' + t.subtitle + '</small>';
    renderSceneButtons();
    bubble.classList.remove('show');
    applyVolume(); // 花园主题立即关掉雨声，只留视频原声
    // 主题切换是硬切换：增益直接落位，避免渐变期间残留雨声
    if(audioCtx && rainGainNode){
      const rg = !homeMode && rainOn() && !muted ? 0.45 : 0;
      rainGainNode.gain.cancelScheduledValues(audioCtx.currentTime);
      rainGainNode.gain.setValueAtTime(rg, audioCtx.currentTime);
      rainGainNode.gain.value = rg;
    }

    ensureThemeLoaded(ti, () => {
      allVideos.forEach(v => {
        v.classList.remove('active');
        v.muted = true;
        if(v !== baseVideo){ try{ v.pause(); }catch(err){} }
      });
      baseVideo.classList.add('active');
      baseVideo.muted = muted;
      baseVideo.volume = muted ? 0 : volume;
      if(imagesReady) resize();
      if(started){ try{ const p = baseVideo.play(); if(p && p.catch) p.catch(()=>{}); }catch(err){} }
    });
  }
  const stopThemeBubble = e => e.stopPropagation();
  themeSwitch.addEventListener('pointerdown', stopThemeBubble);
  themeSwitch.addEventListener('touchstart', stopThemeBubble, {passive:true});
  themeSwitch.addEventListener('click', stopThemeBubble);
  themeSwitch.addEventListener('keydown', e => {
    e.stopPropagation();
    if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); selectTheme(Number(e.target.dataset.theme)); }
  });
  themeSwitch.querySelectorAll('.theme-btn').forEach(btn => {
    btn.addEventListener('click', e => { e.stopPropagation(); selectTheme(Number(btn.dataset.theme)); });
    btn.addEventListener('pointerdown', e => e.stopPropagation());
    btn.addEventListener('touchstart', e => e.stopPropagation(), {passive:true});
  });
  // 画面页的「前往下一主题」按钮，与首页滑块共用同一套切换逻辑
  const stopNextBubble = e => e.stopPropagation();
  themeNextBtn.addEventListener('pointerdown', stopNextBubble);
  themeNextBtn.addEventListener('touchstart', stopNextBubble, {passive:true});
  themeNextBtn.addEventListener('keydown', stopNextBubble);
  themeNextBtn.addEventListener('click', e => {
    e.stopPropagation();
    if(customMode){ exitCustomMode(); return; }
    selectTheme((themeIndex + 1) % THEMES.length);
  });
  // 自定义画面入口：首页与 HUD 都打开同一个画幅调整弹窗
  const customEntryBtn = $('customEntryBtn');
  const customBtn = $('customBtn');
  const cropPickBtn = $('cropPickBtn');
  const cropCancelBtn = $('cropCancelBtn');
  const cropUseBtn = $('cropUseBtn');
  const stopCustomBubble = e => e.stopPropagation();
  [customEntryBtn, customBtn].forEach(btn => {
    btn.addEventListener('pointerdown', stopCustomBubble);
    btn.addEventListener('touchstart', stopCustomBubble, {passive:true});
    btn.addEventListener('keydown', stopCustomBubble);
    btn.addEventListener('click', e => { e.stopPropagation(); openCustomModal(); });
  });
  cropPickBtn.addEventListener('click', e => { e.stopPropagation(); customFileInput.click(); });
  cropCancelBtn.addEventListener('click', e => { e.stopPropagation(); closeCustomModal(); });
  cropUseBtn.addEventListener('click', e => { e.stopPropagation(); useCustomMedia(); });
  customModal.addEventListener('pointerdown', stopCustomBubble);
  customModal.addEventListener('click', stopCustomBubble);
  customFileInput.addEventListener('change', e => {
    e.stopPropagation();
    const f = e.target.files && e.target.files[0];
    handlePickedFile(f);
    customFileInput.value = '';
  });
  window.addEventListener('resize', () => { if(customModal.classList.contains('open')) renderCropPreview(); });

  // ---------- 导出图片 ----------
  // 把「底层画面 + 当前雾层（含已擦开的位置）」合成一张图，所见即所得
  const EXPORT_PLACEHOLDER = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
  const isTouchDevice = () => /iPhone|iPad|iPod|Android|MicroMessenger/i.test(navigator.userAgent)
    || (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent));
  // 触屏设备（含 UA 判断不出来的内置浏览器）都按「长按保存」的说明走
  const prefersTouchUI = () => isTouchDevice()
    || (window.matchMedia && window.matchMedia('(hover: none), (pointer: coarse)').matches);

  // 导出按钮的落点：锚在底部控件上方 16px，且不低于画面中线。
  // 各机型屏高与底部控件高度差得很多，用百分比定死会在某些尺寸上压住「返回主题」，
  // 所以量真实 rect 来算，resize / 进入自定义模式时都重算一次。
  function positionExportFab(){
    if(!exportBtn || exportBtn.classList.contains('hidden')) return;
    // 沉浸式里底部只剩画笔条，按它算会把导出按钮顶到很奇怪的位置
    if(hud.classList.contains('immersive')) return;
    const fRect = frame.getBoundingClientRect();
    const rowEl = document.querySelector('.bottom-row');
    if(!fRect.height || !rowEl) return;
    const rowTop = rowEl.getBoundingClientRect().top - fRect.top;
    const fabH = exportBtn.offsetHeight || 56;
    const gap = 20;
    const wanted = fRect.height - rowTop + gap;      // 距画面底部的距离
    const cap = fRect.height * 0.5;                  // 不低于画面中线
    const bottom = Math.max(fabH * 0.5 + 8, Math.min(wanted, cap));
    exportBtn.style.bottom = Math.round(bottom) + 'px';
  }

  // 右下角签名水印：雾面以浅色为主，用低饱和深青灰 + 细白描边，
  // 这样擦开后的深色画面上不会糊成一团，浅雾上也不会发飘
  function drawWatermark(ctx, w, h){
    const size = Math.max(11, Math.round(w / 36));
    const pad = Math.round(Math.min(w, h) * 0.048);
    ctx.save();
    ctx.textAlign = 'right';
    ctx.textBaseline = 'bottom';
    ctx.font = '500 ' + size + 'px "PingFang SC","Hiragino Sans GB","Microsoft YaHei",system-ui,-apple-system,sans-serif';
    ctx.lineJoin = 'round';
    ctx.lineWidth = Math.max(1.5, size * 0.16);
    ctx.strokeStyle = 'rgba(255,255,255,.55)';
    ctx.strokeText('雾窗 foggy window', w - pad, h - pad);
    ctx.fillStyle = 'rgba(28,54,74,.5)';
    ctx.fillText('雾窗 foggy window', w - pad, h - pad);
    ctx.restore();
  }

  function composeShotCanvas(){
    const out = document.createElement('canvas');
    out.width = customCanvas.width || fogCanvas.width;
    out.height = customCanvas.height || fogCanvas.height;
    const octx = out.getContext('2d');
    octx.fillStyle = '#eff5fa';
    octx.fillRect(0, 0, out.width, out.height);
    try{ octx.drawImage(customCanvas, 0, 0); }catch(err){}
    try{ octx.drawImage(fogCanvas, 0, 0); }catch(err){}
    drawWatermark(octx, out.width, out.height);
    return out;
  }
  function openExportModal(){
    if(!customMode || !customReady) return;
    if(LITE && LITE.hideCustom) return;
    let dataUrl = '';
    try{ dataUrl = composeShotCanvas().toDataURL('image/png'); }catch(err){ dataUrl = ''; }
    if(!dataUrl) return;
    exportImg.src = dataUrl;
    exportHint.textContent = prefersTouchUI() ? '长按图片可保存到相册' : '点「保存图片」，或右键另存为';
    exportModal.classList.add('open');
    exportModal.setAttribute('aria-hidden', 'false');
  }
  function closeExportModal(){
    if(!exportModal.classList.contains('open')) return;
    exportModal.classList.remove('open');
    exportModal.setAttribute('aria-hidden', 'true');
    exportImg.src = EXPORT_PLACEHOLDER;
  }
  function downloadBlob(blob, name){
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = name; a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => { try{ URL.revokeObjectURL(url); }catch(err){} }, 6000);
  }
  function dataUrlToBlob(src){
    // 受限容器（离线）里 fetch(data:) 也可能不可用，直接用 atob 解出字节，任何内核都能跑
    try{
      const comma = src.indexOf(',');
      if(comma < 0) return null;
      const mime = (src.slice(5, comma).split(';')[0] || 'image/png');
      const bin = atob(src.slice(comma + 1));
      const bytes = new Uint8Array(bin.length);
      for(let i=0;i<bin.length;i++) bytes[i] = bin.charCodeAt(i);
      return new Blob([bytes], {type: mime});
    }catch(err){ return null; }
  }
  function deliverShot(blob, name){
    // 手机上优先走系统分享（可直接存相册）；桌面直接下载
    const file = new File([blob], name, {type: 'image/png'});
    if(prefersTouchUI() && navigator.canShare && navigator.canShare({files: [file]})){
      navigator.share({files: [file], title: '雾窗'}).catch(err => {
        // 用户自己取消分享就不再多此一举；分享不可用则回退下载
        if(err && err.name === 'AbortError') return;
        downloadBlob(blob, name);
      });
      return;
    }
    downloadBlob(blob, name);
  }
  function saveExportImage(){
    const src = exportImg.getAttribute('src') || '';
    if(src.indexOf('data:image/') !== 0) return;
    const name = 'foggy-window-' + Date.now() + '.png';
    const blob = dataUrlToBlob(src);
    if(blob){ deliverShot(blob, name); return; }
    fetch(src).then(r => r.blob()).then(b => deliverShot(b, name)).catch(() => {});
  }
  exportBtn.addEventListener('pointerdown', stopCustomBubble);
  exportBtn.addEventListener('touchstart', stopCustomBubble, {passive:true});
  exportBtn.addEventListener('keydown', stopCustomBubble);
  exportBtn.addEventListener('click', e => { e.stopPropagation(); openExportModal(); });
  exportSaveBtn.addEventListener('click', e => { e.stopPropagation(); saveExportImage(); });
  exportCloseBtn.addEventListener('click', e => { e.stopPropagation(); closeExportModal(); });
  exportModal.addEventListener('pointerdown', e => {
    e.stopPropagation();
    if(e.target === exportModal) closeExportModal();
  });
  exportModal.addEventListener('click', stopCustomBubble);

  renderSceneButtons();
  startPreview.style.backgroundImage = 'url(' + THEMES[0].scenes[0].fog + ')';

  // ---------- LITE 容器：隐藏容器里用不了的入口（主网页版整块跳过） ----------
  if(LITE){
    if(LITE.hideCustom){
      if(customEntryBtn) customEntryBtn.style.display = 'none';
      if(customBtn) customBtn.style.display = 'none';
    }
    if(THEMES.length < 2) themeSwitch.style.display = 'none';
  }

  function begin(){
    if(started) return;
    started = true;
    homeMode = false;
    initAudio();
    applyVolume();
    unlockRetry = 0;
    unlockAudio(); // 必须在手势同步栈内播放一次以解锁 iOS/微信音频
    // 真实雨声背景音乐：手势栈内播放，音量压低以突出视频原声
    try{
      if(!rainViaBuffer && rainAudio && rainOn()){
        rainAudio.muted = muted; rainAudio.volume = muted ? 0 : volume * 0.45;
        const rp = rainAudio.play(); if(rp && rp.catch) rp.catch(()=>{});
      }
    }catch(err){}
    try{
      if(!candleViaBuffer){
        candleAudio.muted = muted || !candleOn();
        candleAudio.volume = candleOn() ? Math.min(1, volume * CANDLE_LEVEL) : 0;
        if(candleOn()){ const cp = candleAudio.play(); if(cp && cp.catch) cp.catch(()=>{}); }
      }
    }catch(err){}
    // 底图视频：保留原声（小猫叫声）循环播放，手势里触发以绕过自动播放限制
    // 自定义模式下预置视频全部停掉，声音交给自定义视频
    try{ allVideos.forEach(v => { if(v !== baseVideo || customMode){ try{ v.pause(); }catch(err){} } }); }catch(err){}
    if(!customMode){
      try{
        allVideos.forEach(v => { v.muted = true; });
        baseVideo.muted = muted; baseVideo.volume = muted ? 0 : volume;
        const vp = baseVideo.play(); if(vp && vp.catch) vp.catch(()=>{});
      }catch(err){}
    }
    startOverlay.classList.add('hide');
    hud.classList.remove('immersive');
    hud.classList.remove('hidden');
    restoreBtn.classList.remove('show');
    homeBtn.classList.remove('hidden');
    setTimeout(() => { if(started) startOverlay.style.display = 'none'; }, 650);
    lastInteraction = performance.now();
  }
  // 左上角箭头：回到起始主题页，停掉所有声音与视频
  function goHome(){
    if(!started && !customMode) return;
    setSoundPanel(false);
    if(customMode) exitCustomMode();
    homeMode = true;
    started = false;
    refogging = false; idleRefogging = false;
    allVideos.forEach(v => { try{ v.pause(); }catch(err){} v.muted = true; });
    try{ rainAudio.pause(); }catch(err){}
    try{ candleAudio.pause(); }catch(err){}
    bubble.classList.remove('show');
    noiseLine.classList.add('hidden');
    hud.classList.remove('immersive');
    hud.classList.add('hidden');
    homeBtn.classList.add('hidden');
    restoreBtn.classList.remove('show');
    startOverlay.style.display = '';
    startOverlay.classList.remove('hide');
    applyVolume();
    lastInteraction = performance.now();
  }
  const stopHomeBubble = e => e.stopPropagation();
  homeBtn.addEventListener('pointerdown', stopHomeBubble);
  homeBtn.addEventListener('touchstart', stopHomeBubble, {passive:true});
  homeBtn.addEventListener('keydown', stopHomeBubble);
  homeBtn.addEventListener('click', e => { e.stopPropagation(); goHome(); });
  // 用 touchstart / pointerdown 这类真实手势触发，微信里 click 常被延迟或忽略
  startOverlay.addEventListener('pointerdown', begin);
  startOverlay.addEventListener('touchstart', begin, {passive:true});
  startOverlay.addEventListener('click', begin);
  startOverlay.addEventListener('keydown', e => {
    if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); begin(); }
  });

  // 微信内置浏览器需等 JSBridge 就绪后才能可靠播放
  if(window.WeixinJSBridge){
    WeixinJSBridge.invoke('getNetworkType', {}, () => { if(started){ primeMedia(); unlockRetry = 0; unlockAudio(); } });
  } else {
    document.addEventListener('WeixinJSBridgeReady', () => { if(started){ primeMedia(); unlockRetry = 0; unlockAudio(); } }, false);
  }
  // 首次真实触摸再补一次解锁，覆盖部分机型手势丢失的情况
  document.addEventListener('touchend', () => { unlockRetry = 0; unlockAudio(); }, {passive:true});
  // 自定义视频守护：选文件会短暂切到后台，回来时系统可能把 video 挂起，
  // 定期检查并恢复播放，避免画面卡在某一帧不动。
  setInterval(() => {
    if(!customMode || customKind !== 'video' || document.hidden || !started) return;
    if(!customVideo || !customVideo.src) return;
    if(!customVideo.paused) return;
    try{ const p = customVideo.play(); if(p && p.catch) p.catch(()=>{}); }catch(err){}
  }, 1200);
  // 雨声守护：个别手机系统仍会暂停背景音频，定期检测并自动恢复
  setInterval(() => {
    if(!started || document.hidden || !rainAudio || !rainOn()) return;
    // 已经用解码缓冲区播放，无需守护媒体元素
    if(rainViaBuffer){
      if(audioCtx && audioCtx.state === 'suspended'){ unlockRetry = 0; unlockAudio(); }
      return;
    }
    if(!rainAudio.paused) return;
    try{
      rainAudio.muted = muted;
      rainAudio.volume = muted ? 0 : volume * 0.45;
      const p = rainAudio.play(); if(p && p.catch) p.catch(()=>{});
    }catch(err){}
  }, 1500);
  // 烛火声守护：个别系统暂停后自动恢复（仅金渐层场景）
  setInterval(() => {
    if(!started || document.hidden || candleViaBuffer || !candleOn()) return;
    if(!candleAudio || !candleAudio.paused) return;
    try{
      candleAudio.muted = muted;
      candleAudio.volume = Math.min(1, volume * CANDLE_LEVEL);
      const p = candleAudio.play(); if(p && p.catch) p.catch(()=>{});
    }catch(err){}
  }, 1500);
  // 切回前台时恢复被系统挂起的音频上下文
  document.addEventListener('visibilitychange', () => {
    if(!document.hidden){
      primeMedia();
      if(audioCtx && audioCtx.state === 'suspended'){ unlockRetry = 0; unlockAudio(); }
      if(!rainViaBuffer && rainOn()){ try{ const rp = rainAudio.play(); if(rp && rp.catch) rp.catch(()=>{}); }catch(err){} }
      try{
        if(!candleViaBuffer){
          candleAudio.muted = muted || !candleOn();
          candleAudio.volume = candleOn() ? Math.min(1, volume * CANDLE_LEVEL) : 0;
          if(candleOn()){ const cp = candleAudio.play(); if(cp && cp.catch) cp.catch(()=>{}); }
        }
      }catch(err){}
      if(customMode || customAudition){
        // 自定义场景/正在挑图：预置视频（猫叫）一律不播，背景只留白噪音
        allVideos.forEach(v => { try{ v.pause(); }catch(err){} v.muted = true; });
        if(customMode && customKind === 'video' && customVideo){
          try{ const p = customVideo.play(); if(p && p.catch) p.catch(()=>{}); }catch(err){}
        }
      }else{
        try{ allVideos.forEach(v => { if(v !== baseVideo){ try{ v.pause(); }catch(err){} } }); }catch(err){}
        try{
          if(videoThroughWebAudio){ baseVideos.forEach(v => { v.muted = false; v.volume = 1; }); }
          else { baseVideo.muted = muted; baseVideo.volume = muted ? 0 : volume; }
          const vp = baseVideo.play(); if(vp && vp.catch) vp.catch(()=>{});
        }catch(err){}
      }
    }
  });

  brushSlider.addEventListener('input', e => {
    e.stopPropagation();
    brushScale = +e.target.value / 100;
    brushVal.textContent = e.target.value + '%';
    buildBrush(); // 按新尺寸重建预渲染画笔
    lastInteraction = performance.now();
  });
  squeegeeBtn.addEventListener('click', e => {
    e.stopPropagation();
    squeegeeOn = !squeegeeOn;
    squeegeeBtn.classList.toggle('on', squeegeeOn);
    squeegeeBtn.textContent = '刮水器：' + (squeegeeOn ? '开' : '关');
    squeegeeBtn.setAttribute('aria-pressed', String(squeegeeOn));
    hoverSeen = false;
    lastInteraction = performance.now();
  });
  refogBtn.addEventListener('click', e => { e.stopPropagation(); startRefog(900, false); });
  breathBtn.addEventListener('click', e => {
    e.stopPropagation();
    breathEnabled = !breathEnabled;
    breathBtn.classList.toggle('on', breathEnabled);
    breathBtn.textContent = '自动回雾：' + (breathEnabled ? '开' : '关');
    breathBtn.setAttribute('aria-pressed', String(breathEnabled));
    lastInteraction = performance.now();
  });
  hideBtn.addEventListener('click', e => {
    e.stopPropagation();
    // 沉浸式只收起界面，画笔粗细仍留在底部，方便边看边调
    hud.classList.add('immersive');
    restoreBtn.classList.add('show');
    lastInteraction = performance.now();
  });
  restoreBtn.addEventListener('click', e => {
    e.stopPropagation();
    hud.classList.remove('immersive');
    restoreBtn.classList.remove('show');
    positionExportFab();
    lastInteraction = performance.now();
  });
  function syncMuteUI(){
    muteBtn.classList.toggle('muted', muted);
    soundFab.classList.toggle('muted', muted);
    muteBtn.setAttribute('aria-label', muted ? '取消静音' : '静音');
    soundFab.setAttribute('aria-label', muted ? '声音（已静音）' : '声音设置');
  }
  volumeSlider.addEventListener('input', e => {
    e.stopPropagation();
    volume = +e.target.value / 100;
    if(volume > 0){ muted = false; syncMuteUI(); }
    applyVolume();
  });
  muteBtn.addEventListener('click', e => {
    e.stopPropagation();
    muted = !muted;
    syncMuteUI();
    applyVolume();
  });
  // 自定义场景白噪音：独立音量与开关，素材自带声音不再使用
  function syncNoiseUI(){
    noiseVal.textContent = noiseSlider.value + '%';
    noiseToggleBtn.textContent = whiteNoiseOn ? '白噪音：开' : '白噪音：关';
    noiseToggleBtn.setAttribute('aria-pressed', String(whiteNoiseOn));
  }
  noiseSlider.addEventListener('input', e => {
    e.stopPropagation();
    whiteNoiseVol = Number(e.target.value) / 100;
    if(whiteNoiseVol > 0) whiteNoiseOn = true;
    syncNoiseUI();
    applyVolume();
  });
  const stopNoiseBubble = e => e.stopPropagation();
  noiseSlider.addEventListener('pointerdown', stopNoiseBubble);
  noiseSlider.addEventListener('touchstart', stopNoiseBubble, {passive:true});
  noiseSlider.addEventListener('keydown', stopNoiseBubble);
  noiseToggleBtn.addEventListener('pointerdown', stopNoiseBubble);
  noiseToggleBtn.addEventListener('touchstart', stopNoiseBubble, {passive:true});
  noiseToggleBtn.addEventListener('keydown', stopNoiseBubble);
  noiseToggleBtn.addEventListener('click', e => {
    e.stopPropagation();
    whiteNoiseOn = !whiteNoiseOn;
    syncNoiseUI();
    applyVolume();
  });
  // 圆形声音按钮：点开/收起音量面板
  function setSoundPanel(open){
    soundPanel.classList.toggle('open', open);
    soundFab.setAttribute('aria-expanded', String(open));
  }
  soundFab.addEventListener('click', e => {
    e.stopPropagation();
    setSoundPanel(!soundPanel.classList.contains('open'));
    lastInteraction = performance.now();
  });
  // 点面板外部时收起（不影响擦玻璃）
  frame.addEventListener('pointerdown', e => {
    if(soundPanel.classList.contains('open') && !e.target.closest('.sound-control')) setSoundPanel(false);
  }, true);

  // ---------- animation loop ----------
  let lastFrame = performance.now();
  function animate(now){
    const dt = Math.min(0.05, (now - lastFrame)/1000);
    lastFrame = now;

    // 自定义画面底层：逐帧绘制用户媒体（视频/GIF 会动），静态图片则保持
    if(customMode){
      customCtx.clearRect(0, 0, W, H);
      if(customReady && customMedia) drawMediaCover(customCtx, customMedia, W, H, customZoom, customPanX, customPanY);
    }

    fxCtx.clearRect(0, 0, W, H);

    // 刮水器写实刀头：图片里 T 形握持点（手柄接刮条处）对准指针，
    // 横拖时刮条竖直、竖拖时刮条水平；一次拖动内角度锁定，不逐帧旋转。
    if(squeegeeOn && hoverSeen && started && squeegeeToolImg.complete && squeegeeToolImg.naturalWidth){
      const drawW = sqHalfW * 2;
      const drawH = drawW * squeegeeToolImg.naturalHeight / squeegeeToolImg.naturalWidth;
      fxCtx.save();
      fxCtx.translate(hoverX, hoverY);
      fxCtx.rotate(sqAngle);
      // 旋转后握持点落在指针：以图片中握持点的相对坐标做偏移
      fxCtx.drawImage(squeegeeToolImg, -SQ_GRIP_X*drawW, -SQ_GRIP_Y*drawH, drawW, drawH);
      fxCtx.restore();
    }

    // 按帧合并擦除轨迹：跟随手指顺滑，避免高频事件里反复创建渐变
    if(strokePoints.length){
      let px = lastStrokeX, py = lastStrokeY;
      for(const pt of strokePoints){ eraseSegment(px, py, pt.x, pt.y); px = pt.x; py = pt.y; }
      lastStrokeX = px; lastStrokeY = py;
      strokePoints.length = 0;
    }
    if(progressDirty){ progressDirty = false; updateProgress(); }

    // 自动回雾：静置片刻后缓缓重新凝结
    if(breathEnabled && started && !refogging && !pointerDown){
      const idle = now - lastInteraction;
      if(idle > 4000 && !idleRefogging){ idleRefogging = true; startRefog(3600, true); }
    }

    // 起雾动画
    if(refogging){
      refogT += dt*1000;
      const t = Math.min(1, refogT/refogDur);
      // 先快后慢：静置后马上能看见雾涌上来，结尾慢慢收住
      const ease = 1 - Math.pow(1 - t, 2);
      const add = (ease - refogPrev) / Math.max(0.0001, 1 - refogPrev);
      fogCtx.save();
      fogCtx.globalAlpha = Math.max(0, Math.min(1, add));
      fogCtx.drawImage(fogSource, 0, 0, W, H);
      fogCtx.restore();
      refogPrev = ease;
      // 进度随雾回退，而不是瞬间清零
      const shown = Math.round(refogPct * (1 - ease));
      progressText.textContent = shown + '%';
      progressFill.style.transform = 'scaleX(' + (shown/100) + ')';
      if(t >= 1){ refogging = false; resetFog(); idleRefogging = false; }
    }

    // 滑落的水珠：以竖直下落为主，仅随高度做平缓单调的轻微偏折（无左右摆动）
    for(const d of runners){
      d.y += d.speed*dt;
      const t = Math.max(0, Math.min(1, (d.y + 20) / (H + 40)));
      d.x = d.baseX + d.drift * t * t * (3 - 2*t); // smoothstep：平滑单调偏折
      if(d.y > H+25){ Object.assign(d, newRunner(-20)); continue; }
      fogCtx.save();
      fogCtx.globalCompositeOperation = 'destination-out';
      fogCtx.beginPath(); fogCtx.arc(d.x, d.y, d.r*0.5, 0, Math.PI*2);
      fogCtx.fillStyle = 'rgba(0,0,0,.08)'; fogCtx.fill();
      fogCtx.restore();
      const g = fxCtx.createRadialGradient(d.x-d.r*0.3, d.y-d.r*0.3, 0, d.x, d.y, d.r);
      g.addColorStop(0, 'rgba(255,255,255,.8)');
      g.addColorStop(0.6, 'rgba(255,255,255,.12)');
      g.addColorStop(1, 'rgba(255,255,255,.3)');
      fxCtx.fillStyle = g;
      fxCtx.beginPath(); fxCtx.arc(d.x, d.y, d.r, 0, Math.PI*2); fxCtx.fill();
    }

    // 擦拭时残留的水光
    for(let i=sparkles.length-1; i>=0; i--){
      const s = sparkles[i];
      s.life -= dt*1.6;
      if(s.life <= 0){ sparkles.splice(i,1); continue; }
      fxCtx.beginPath(); fxCtx.arc(s.x, s.y, s.r*(0.6+s.life), 0, Math.PI*2);
      fxCtx.fillStyle = 'rgba(255,255,255,' + (s.life*0.22).toFixed(3) + ')';
      fxCtx.fill();
    }

    // 触碰小猫时的水波涟漪
    for(let i=ripples.length-1; i>=0; i--){
      const rp = ripples[i];
      rp.life -= dt*1.4; rp.r += dt*70;
      if(rp.life <= 0){ ripples.splice(i,1); continue; }
      fxCtx.beginPath(); fxCtx.arc(rp.x, rp.y, rp.r, 0, Math.PI*2);
      fxCtx.strokeStyle = 'rgba(220,245,248,' + (rp.life*0.25).toFixed(3) + ')';
      fxCtx.lineWidth = 1.2; fxCtx.stroke();
    }

    requestAnimationFrame(animate);
  }

  // ---------- boot ----------
  // LITE：容器里点开即玩，不摆首页。首帧没有用户手势，声音与视频
  // 等第一次真实触摸时再补一次解锁与播放。
  function startLite(){
    if(started) return;
    startOverlay.style.display = 'none';
    begin();
    const revive = () => { if(started){ unlockRetry = 0; unlockAudio(); primeMedia(); } };
    document.addEventListener('pointerdown', revive, {passive:true});
    document.addEventListener('touchstart', revive, {passive:true});
  }
  let booted = false;
  function boot(){
    if(booted) return; booted = true; imagesReady = true; resize();
    requestAnimationFrame(animate);
    if(LITE && LITE.skipHome) startLite();
  }
  // 只等当前（猫猫）主题加载完成；花园主题在用户切换时再取
  ensureThemeLoaded(0, boot);
  setTimeout(boot, 4000); // 兜底：媒体加载异常时仍能进入游戏
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 180);
  });
})();
