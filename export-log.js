/* 把浏览器端的导出进度实时转发到 server.mjs 的终端输出。 */
(function () {
  'use strict';

  var lastProgress = -1;
  // 只有本地 server.mjs 才提供 /__log；GitHub Pages 等纯静态托管下不发请求，避免控制台 404。
  var hasLogEndpoint = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);

  function stamp() {
    var d = new Date();
    return [d.getHours(), d.getMinutes(), d.getSeconds()]
      .map(function (n) { return String(n).padStart(2, '0'); })
      .join(':');
  }

  function send(level, message) {
    var line = '[' + stamp() + '] [' + level.toUpperCase() + '] ' + message;
    console.log(line);
    if (!hasLogEndpoint) return;
    try {
      fetch('/__log', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ level: level, message: line }),
        keepalive: true
      }).catch(function () { /* 静态服务器（python -m http.server）下忽略 */ });
    } catch (e) { /* 不影响导出本身 */ }
  }

  window.atoExportLog = {
    info: function (message) { send('info', message); },
    error: function (message) { send('error', message); },
    progress: function (label, percent) {
      var p = Math.max(0, Math.min(100, Math.round(percent || 0)));
      if (p !== 100 && p !== lastProgress && p - lastProgress < 20) return;
      lastProgress = p;
      send('info', label + '：' + p + '%');
      if (p === 100) lastProgress = -1;
    },
    reset: function () { lastProgress = -1; }
  };
})();
