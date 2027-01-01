/* 방문자 수: 폰마다 만든 임의 번호로 하루 한 번만 센다. 서버가 답한 실제 숫자만 보여 주고, 답이 없으면 아무것도 띄우지 않는다 */
(function () {
  var U = 'https://kfsclopdtaqeigcbpjgl.supabase.co/rest/v1/rpc/visit', K = 'sb_publishable_xodidncYzcV8vPCqH_mhew_ekHELCeB', N = 'dogv_vid', last = '', el = null;
  var test = /[?&]room=TEST/i.test(location.search);
  function id() {
    try { var v = localStorage.getItem(N); if (/^[0-9a-f-]{36}$/.test(v || '')) return v; var b = crypto.getRandomValues(new Uint8Array(16)); b[6] = b[6] & 15 | 64; b[8] = b[8] & 63 | 128; var h = Array.prototype.map.call(b, function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); v = h.replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, '$1-$2-$3-$4-$5'); localStorage.setItem(N, v); return localStorage.getItem(N) === v ? v : null; } catch (e) { return null; }
  }
  function show(d) {
    var p = document.getElementById('ui-plaza'); if (!p || !(d.total > 0)) return;
    if (!el) { var s = document.createElement('style'); s.textContent = '#visitN{position:absolute;left:6px;bottom:calc(env(safe-area-inset-bottom,0px) + 70px);padding:4px 7px;border-radius:10px;background:rgba(255,250,238,.9);color:#6B4A2E;font:400 11px/1.45 Jua,sans-serif;pointer-events:none;box-shadow:0 1px 4px rgba(60,40,20,.2)}body.field-on #visitN{display:none}#visitN b{font-weight:400;color:#B4531F}'; document.head.appendChild(s); el = document.createElement('div'); el.id = 'visitN'; p.appendChild(el); }
    el.innerHTML = '오늘 <b>' + Number(d.today).toLocaleString() + '</b><br>전체 <b>' + Number(d.total).toLocaleString() + '</b>'; el.setAttribute('aria-label', '오늘 방문 ' + d.today + '명, 전체 ' + d.total + '명');
  }
  function go() {
    var day = new Date(Date.now() + 324e5).toISOString().slice(0, 10); if (document.hidden || last === day) return; last = day; var h = { apikey: K, 'Content-Type': 'application/json' }; if (/^eyJ/.test(K)) h.Authorization = 'Bearer ' + K;
    fetch(U, { method: 'POST', headers: h, body: JSON.stringify({ v: test ? null : id() }) }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(show).catch(function () {});
  }
  go(); document.addEventListener('visibilitychange', go);
})();
