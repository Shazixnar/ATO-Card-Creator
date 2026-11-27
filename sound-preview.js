/* 音效试听：选择下拉项时自动播放短预览，按钮可播放完整音效。音频来自游戏 resources.assets 导出的 WAV。 */
(function () {
  var audio = null;
  var currentId = '';
  var currentBtn = null;
  var stopTimer = null;

  function tr(key) {
    return window.__atoI18N && window.__atoI18N.isEnabled() ? window.__atoI18N.tr(key) : key;
  }

  function ensureAudio() {
    if (audio) return audio;
    audio = new Audio();
    audio.preload = 'none';
    audio.addEventListener('ended', function () { resetButton(); });
    audio.addEventListener('error', function () {
      if (currentBtn) currentBtn.title = '音频文件不存在：' + currentId;
      resetButton();
    });
    return audio;
  }

  function resetButton() {
    if (stopTimer) { clearTimeout(stopTimer); stopTimer = null; }
    if (currentBtn) {
      currentBtn.classList.remove('active');
      currentBtn.textContent = currentBtn.getAttribute('data-label') || tr('Preview sound');
    }
    currentBtn = null;
    currentId = '';
  }

  function stop() {
    if (!audio) return;
    audio.pause();
    try { audio.currentTime = 0; } catch (e) { /* 尚未加载 */ }
    resetButton();
  }

  function buttonFor(selectId) {
    return document.querySelector('[data-sound-preview="' + selectId + '"]');
  }

  function play(id, btn, autoPreview) {
    if (!id) { stop(); return; }
    if (currentId === id && currentBtn === btn && audio && !audio.paused) { stop(); return; }
    if (audio) { audio.pause(); }
    resetButton();

    var el = ensureAudio();
    var url = new URL('AtO_sounds/' + encodeURIComponent(id) + '.wav', document.baseURI).href;
    currentId = id;
    currentBtn = btn || null;
    if (currentBtn) {
      if (!currentBtn.getAttribute('data-label')) currentBtn.setAttribute('data-label', currentBtn.textContent);
      currentBtn.classList.add('active');
      currentBtn.textContent = tr('Stop');
      currentBtn.title = tr('Stop') + '：' + id;
    }
    el.src = url;
    el.currentTime = 0;
    var p = el.play();
    if (p && typeof p.catch === 'function') {
      p.catch(function (err) {
        console.warn('[音效试听] 播放失败', id, err);
        if (currentBtn) currentBtn.title = '无法播放：' + id;
        resetButton();
      });
    }
    if (autoPreview) {
      stopTimer = setTimeout(function () {
        if (audio && !audio.paused) { audio.pause(); try { audio.currentTime = 0; } catch (e) {} }
        resetButton();
      }, 1300);
    }
  }

  function bind() {
    document.querySelectorAll('[data-sound-preview]').forEach(function (btn) {
      var selectId = btn.getAttribute('data-sound-preview');
      btn.addEventListener('click', function () {
        var sel = document.getElementById(selectId);
        if (!sel || !sel.value) return;
        var full = btn.getAttribute('title') === 'Play full sound' || btn.textContent === tr('Play full sound');
        play(sel.value, btn, !full);
      });
      if (!btn.getAttribute('data-label')) btn.setAttribute('data-label', btn.textContent);
    });
    ['select_sound_pre_action', 'select_sound_pre_action_female', 'select_sound'].forEach(function (selectId) {
      var sel = document.getElementById(selectId);
      if (!sel) return;
      sel.addEventListener('change', function () {
        play(sel.value, buttonFor(selectId), true);
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
  else bind();

  window.atoSoundPreview = { play: play, stop: stop };
})();
