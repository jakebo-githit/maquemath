/**
 * 小麻雀数学 · 音效系统
 * 纯 Web Audio API 生成，无需外部文件
 */
(function () {
  let _ac = null;

  function getAC() {
    if (!_ac) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      _ac = new AC();
    }
    if (_ac.state === 'suspended') _ac.resume();
    return _ac;
  }

  // 核心：播放单个音符（带淡入淡出包络）
  function tone(ac, freq, type, start, dur, vol) {
    const osc  = ac.createOscillator();
    const gain = ac.createGain();
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(vol, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    osc.start(start);
    osc.stop(start + dur + 0.05);
  }

  // ✅ 答对 —— C-E-G-C 上升琶音（明亮欢快）
  window.playCorrect = function () {
    const ac = getAC(); if (!ac) return;
    const t = ac.currentTime;
    [523, 659, 784, 1047].forEach((f, i) =>
      tone(ac, f, 'sine', t + i * 0.1, 0.28, 0.24));
  };

  // ❌ 答错 —— 两音轻柔下降（温和，不吓人）
  window.playWrong = function () {
    const ac = getAC(); if (!ac) return;
    const t = ac.currentTime;
    tone(ac, 370, 'sine', t,       0.18, 0.16);
    tone(ac, 277, 'sine', t + 0.18, 0.22, 0.10);
  };

  // ⭐ 获得星星 —— 高音闪烁（晶莹感）
  window.playStar = function () {
    const ac = getAC(); if (!ac) return;
    const t = ac.currentTime;
    [880, 1109, 1319, 1760].forEach((f, i) =>
      tone(ac, f, 'sine', t + i * 0.07, 0.18, 0.16));
  };

  // 🎉 课程完成 —— 胜利小旋律（C 大调上行）
  window.playComplete = function () {
    const ac = getAC(); if (!ac) return;
    const t = ac.currentTime;
    // 主旋律
    const melody  = [523, 659, 784, 523, 659, 784, 1047, 784, 1047, 1319];
    const offsets = [0,  0.15, 0.30, 0.50, 0.65, 0.80, 0.95, 1.15, 1.30, 1.45];
    const durs    = [0.2, 0.2, 0.2, 0.2,  0.2,  0.2,  0.3,  0.2,  0.2,  0.55];
    melody.forEach((f, i) =>
      tone(ac, f, 'sine', t + offsets[i], durs[i] + 0.12, 0.28));
    // 底音和弦伴奏
    [262, 330, 392].forEach(f =>
      tone(ac, f, 'triangle', t + 0.95, 0.8, 0.10));
  };

  // 🔘 导航按钮点击 —— 极短轻拍
  window.playClick = function () {
    const ac = getAC(); if (!ac) return;
    tone(ac, 620, 'sine', ac.currentTime, 0.07, 0.09);
  };

  // 🔢 PIN 数字键按下 —— 键盘触感
  window.playPinTap = function () {
    const ac = getAC(); if (!ac) return;
    tone(ac, 820, 'sine', ac.currentTime, 0.055, 0.11);
  };

  // 🔓 PIN 验证成功 —— 三音上升
  window.playPinSuccess = function () {
    const ac = getAC(); if (!ac) return;
    const t = ac.currentTime;
    [523, 659, 784].forEach((f, i) =>
      tone(ac, f, 'sine', t + i * 0.12, 0.22, 0.20));
  };

  // 🚫 PIN 验证失败 —— 两声下降方波（明显但不刺耳）
  window.playPinError = function () {
    const ac = getAC(); if (!ac) return;
    const t = ac.currentTime;
    tone(ac, 311, 'square', t,       0.14, 0.12);
    tone(ac, 233, 'square', t + 0.15, 0.20, 0.09);
  };

  // 🔄 重置完成 —— 轻盈确认音
  window.playReset = function () {
    const ac = getAC(); if (!ac) return;
    const t = ac.currentTime;
    tone(ac, 440, 'sine', t,      0.12, 0.16);
    tone(ac, 659, 'sine', t + 0.14, 0.20, 0.14);
  };

  // ──────────────────────────────────────────────────
  // 事件委托：自动给导航按钮/tab/数字键盘添加音效
  // 无需修改各页面按钮的 onclick
  // ──────────────────────────────────────────────────
  document.addEventListener('click', function (e) {
    const el = e.target.closest('.btn-next, .btn-prev, .tab-btn, .np-btn, .panel-action, .back-btn');
    if (!el) return;
    if (el.matches('.np-btn'))                          { playPinTap(); return; }
    if (el.matches('.btn-next, .btn-prev, .tab-btn'))   { playClick();  return; }
    if (el.matches('.panel-action, .back-btn'))         { playClick();  return; }
  }, true); // capture 阶段，先于页面逻辑触发
})();
