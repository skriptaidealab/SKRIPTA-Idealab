/* Google Analytics 4: učitava se tek nakon pristanka. */
(function () {
  var ID = 'G-CMQP57WZXJ', KEY = 'sk_consent', loaded = false;
  var en = (document.documentElement.lang || '').indexOf('en') === 0;
  var T = en
    ? { text: 'We use cookies to see how many bookings come from our ads. Is that OK?', yes: 'Accept', no: 'No thanks', more: 'Privacy', url: 'privacy-en.html' }
    : { text: 'Koristimo kolačiće da vidimo koliko rezervacija dolazi iz oglasa. Pristaješ?', yes: 'Prihvatam', no: 'Ne hvala', more: 'Privatnost', url: 'privatnost.html' };

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function consent(v) { return { analytics_storage: v, ad_storage: v, ad_user_data: v, ad_personalization: v }; }

  function load() {
    window['ga-disable-' + ID] = false;
    if (loaded) { gtag('consent', 'update', consent('granted')); return; }
    loaded = true;
    gtag('consent', 'default', consent('granted'));
    gtag('js', new Date());
    gtag('config', ID);
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
  }
  function refuse() {
    window['ga-disable-' + ID] = true;
    if (loaded) gtag('consent', 'update', consent('denied'));
    var host = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (!/^(_ga|_gcl)/.test(n)) return;
      ['', '; domain=' + host, '; domain=.' + host].forEach(function (d) { document.cookie = n + '=; Max-Age=0; path=/' + d; });
    });
  }

  function banner() {
    if (document.getElementById('sk-consent')) return;
    var box = document.createElement('div');
    box.id = 'sk-consent'; box.setAttribute('role', 'region'); box.setAttribute('aria-label', T.more);
    box.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:1000;max-width:520px;margin:0 auto;background:#fff;color:#1A1A1A;border:2px solid #1A1A1A;padding:16px 18px;font-size:14px;line-height:1.5';
    var p = document.createElement('p'); p.style.cssText = 'margin:0 0 12px'; p.textContent = T.text + ' ';
    var a = document.createElement('a'); a.href = T.url; a.textContent = T.more; a.style.textDecoration = 'underline';
    p.appendChild(a); box.appendChild(p);
    var row = document.createElement('div'); row.style.cssText = 'display:flex;gap:10px';
    [[T.yes, 'yes'], [T.no, 'no']].forEach(function (o) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = o[0];
      b.style.cssText = 'flex:1;padding:11px;font:inherit;font-weight:800;cursor:pointer;border:2px solid #1A1A1A;background:#fff;color:#1A1A1A';
      b.addEventListener('click', function () { set(o[1]); box.remove(); if (o[1] === 'yes') load(); else refuse(); });
      row.appendChild(b);
    });
    box.appendChild(row);
    document.body.appendChild(box);
  }

  window.skTrack = function (name) { if (get() === 'yes' && loaded) gtag('event', name); };
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-cookie-settings]');
    if (t) { e.preventDefault(); banner(); }
  });

  if (get() === 'yes') load();
  else if (get() !== 'no') banner();
})();
