/* 特效即时预览：用游戏资源提取的逐帧精灵表在 Canvas 上播放近似动画。 */
(function () {
  var meta = null;
  var metaPromise = null;
  var metaByLower = null;
  var imageCache = {};
  var rafId = null;
  var stopTimer = null;
  var currentId = '';
  var currentBtn = null;
  var canvas, ctx, titleEl, noteEl;

  function tr(key) {
    return window.__atoI18N && window.__atoI18N.isEnabled() ? window.__atoI18N.tr(key) : key;
  }

  function loadMeta() {
    if (meta) return Promise.resolve(meta);
    if (!metaPromise) {
      metaPromise = fetch('AtO_fx/effects.json').then(function (r) {
        if (!r.ok) throw new Error('effects.json ' + r.status);
        return r.json();
      }).then(function (data) {
        meta = data;
        metaByLower = {};
        Object.keys(data.effects || {}).forEach(function (id) {
          metaByLower[id.toLowerCase()] = data.effects[id];
        });
        return data;
      });
    }
    return metaPromise;
  }

  function getImage(src) {
    if (imageCache[src]) return imageCache[src];
    var img = new Image();
    img.src = src;
    imageCache[src] = img;
    return img;
  }

  function paintFrame(info, img, frame) {
    if (!ctx || !img.complete || !img.naturalWidth) return;
    var cell = info.cell || 160;
    var cols = info.cols || 8;
    var col = frame % cols;
    var row = Math.floor(frame / cols);
    var size = Math.min(canvas.width - 20, canvas.height - 20);
    var dx = (canvas.width - size) / 2;
    var dy = (canvas.height - size) / 2;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    try {
      ctx.drawImage(img, col * cell, row * cell, cell, cell, dx, dy, size, size);
    } catch (e) {
      /* 精灵表尚未就绪 */
    }
  }

  function paintText(text) {
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#ddd';
    ctx.font = '13px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, canvas.width / 2, canvas.height / 2);
  }

  function resetButton() {
    if (currentBtn) {
      currentBtn.classList.remove('active');
      currentBtn.textContent = currentBtn.getAttribute('data-label') || tr('Preview effect');
    }
    currentBtn = null;
    currentId = '';
  }

  function stop() {
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    if (stopTimer) { clearTimeout(stopTimer); stopTimer = null; }
    resetButton();
  }

  function play(id, btn) {
    stop();
    if (!id) {
      paintText(tr('Choose an effect to preview'));
      if (titleEl) titleEl.textContent = tr('Effect preview');
      if (noteEl) noteEl.textContent = tr('Choose an effect to preview');
      return;
    }
    loadMeta().then(function (data) {
      var info = metaByLower[id.toLowerCase()];
      if (!info) {
        paintText(tr('No preview for this effect'));
        if (titleEl) titleEl.textContent = id;
        if (noteEl) noteEl.textContent = tr('No preview for this effect');
        return;
      }
      currentId = id;
      currentBtn = btn || null;
      if (currentBtn) {
        if (!currentBtn.getAttribute('data-label')) currentBtn.setAttribute('data-label', currentBtn.textContent);
        currentBtn.classList.add('active');
        currentBtn.textContent = tr('Stop');
      }
      if (titleEl) titleEl.textContent = id;
      var note = '';
      if (info.approx) note += (note ? ' · ' : '') + tr('approximate preview');
      if (info.static) note += (note ? ' · ' : '') + tr('static frame');
      if (noteEl) noteEl.textContent = note || tr('Effect preview');

      var img = getImage(new URL(info.sheet, document.baseURI).href);
      var fps = data.fps || info.fps || 20;
      var count = Math.max(1, info.count || 1);
      var start = null;
      var duration = Math.max(2200, count / fps * 1000 * 1.4);
      stopTimer = setTimeout(stop, duration + 300);

      function tick(ts) {
        if (start === null) start = ts;
        var frame = Math.min(count - 1, Math.floor((ts - start) / 1000 * fps) % count);
        paintFrame(info, img, frame);
        if (img.complete && img.naturalWidth && (ts - start) > duration) { stop(); return; }
        rafId = requestAnimationFrame(tick);
      }
      rafId = requestAnimationFrame(tick);
    }).catch(function (err) {
      console.warn('[特效预览] 加载失败', err);
      paintText(tr('No preview for this effect'));
      if (noteEl) noteEl.textContent = tr('No preview for this effect');
    });
  }

  function bind() {
    canvas = document.getElementById('ato-fx-canvas');
    ctx = canvas ? canvas.getContext('2d') : null;
    titleEl = document.getElementById('ato-fx-title');
    noteEl = document.getElementById('ato-fx-note');
    if (!ctx) return;
    paintText(tr('Choose an effect to preview'));

    document.querySelectorAll('[data-fx-preview]').forEach(function (btn) {
      var selectId = btn.getAttribute('data-fx-preview');
      if (!btn.getAttribute('data-label')) btn.setAttribute('data-label', btn.textContent);
      btn.addEventListener('click', function () {
        var sel = document.getElementById(selectId);
        if (!sel || !sel.value) return;
        if (currentId === sel.value && currentBtn === btn) stop();
        else play(sel.value, btn);
      });
    });
    ['select_effect_pre_action', 'select_effect_caster', 'select_effect_target',
      'select_effectitemowner', 'select_item_effect_caster', 'select_item_effect_target', 'select_effect_trail'].forEach(function (selectId) {
      var sel = document.getElementById(selectId);
      if (!sel) return;
      sel.addEventListener('change', function () {
        var btn = document.querySelector('[data-fx-preview="' + selectId + '"]');
        play(sel.value, btn);
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
  else bind();

  window.atoFxPreview = { play: play, stop: stop };
})();
