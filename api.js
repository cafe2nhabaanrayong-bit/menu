// เชื่อมหน้าเว็บบน GitHub Pages กับหลังบ้าน Google Apps Script (ไม่ต้องแก้ไฟล์นี้)
(function () {
  if (window.google && window.google.script) return;
  function call(fn, args, ok, fail) {
    var url = window.API_URL || '';
    if (!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(url)) {
      if (fail) fail(new Error('ยังไม่ได้ใส่ลิงก์ /exec ของ Apps Script ในไฟล์ config.js'));
      return;
    }
    fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ fn: fn, args: args }) })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (j.ok) { if (ok) ok(j.data); } else if (fail) fail(new Error(j.error)); })
      .catch(function () { if (fail) fail(new Error('เชื่อมต่อหลังบ้านไม่ได้ ลองอีกครั้ง')); });
  }
  function runner() {
    var ok, fail;
    return new Proxy({}, {
      get: function (t, k) {
        if (k === 'withSuccessHandler') return function (h) { ok = h; return this; };
        if (k === 'withFailureHandler') return function (h) { fail = h; return this; };
        return function () { call(k, Array.prototype.slice.call(arguments), ok, fail); };
      },
    });
  }
  window.google = { script: { get run() { return runner(); } } };
})();
