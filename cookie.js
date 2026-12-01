/* Nuance: cookiemelding. De site gebruikt geen tracking- of reclamecookies, enkel functionele opslag. */
(function () {
  'use strict';
  var KEY = 'nuance-cookies-ok';
  if (/[?&]edit=1/.test(location.search)) return;
  function seen() { try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } }
  function remember() { try { localStorage.setItem(KEY, '1'); } catch (e) {} }

  var css = '.nc-cookie{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:520px;margin:0 auto;' +
    'background:rgba(46,30,40,.94);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);color:#EAE3DA;' +
    'border:1px solid rgba(234,227,218,.16);border-radius:18px;padding:18px 20px;box-shadow:0 18px 50px rgba(0,0,0,.35);' +
    'font:400 14.5px/1.6 Inter,"Helvetica Neue",Arial,sans-serif;display:flex;flex-wrap:wrap;align-items:center;gap:14px;' +
    'opacity:0;transform:translateY(12px);transition:opacity .35s ease,transform .35s ease}' +
    '.nc-cookie.on{opacity:1;transform:none}' +
    '.nc-cookie p{margin:0;flex:1 1 260px;color:#DDD0C6}' +
    '.nc-cookie a{color:#E6C3C9;text-underline-offset:4px}' +
    '.nc-cookie button{flex:none;min-height:44px;padding:0 22px;border:0;border-radius:999px;background:#EAE3DA;color:#3E2A35;' +
    'font:600 14px/1 Inter,sans-serif;cursor:pointer}' +
    '.nc-cookie button:active{transform:scale(.97)}' +
    '@media (prefers-reduced-motion:reduce){.nc-cookie{transition:opacity .2s ease;transform:none}}';

  function show() {
    if (document.querySelector('.nc-cookie')) return;
    if (!document.getElementById('nc-cookie-css')) {
      var st = document.createElement('style'); st.id = 'nc-cookie-css'; st.textContent = css; document.head.appendChild(st);
    }
    var box = document.createElement('div');
    box.className = 'nc-cookie'; box.setAttribute('role', 'region'); box.setAttribute('aria-label', 'Cookies');
    box.innerHTML = '<p>Deze website gebruikt geen cookies om je te volgen of voor reclame, enkel wat technisch nodig is om de site goed te laten werken. ' +
      '<a href="/privacy.html#cookies">Meer info</a></p><button type="button">Oké</button>';
    box.querySelector('button').addEventListener('click', function () {
      remember(); box.classList.remove('on'); setTimeout(function () { box.remove(); }, 350);
    });
    document.body.appendChild(box);
    requestAnimationFrame(function () { requestAnimationFrame(function () { box.classList.add('on'); }); });
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('[data-cookies]') : null;
    if (a) { e.preventDefault(); show(); }
  });
  function init() { if (!seen()) setTimeout(show, 900); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
