/*! TOP Genius Video · pilot player v0.1 · Top Networks Inc.
 * One tag on an article page:
 *   <script async src="https://topnetworks.co/genius/genius-video.js"
 *           data-ad-unit="/23062212598/genius_video"></script>
 * Optional attributes:
 *   data-ad-tag   full VAST tag URL (overrides data-ad-unit)
 *   data-base     where the videos live (defaults to this script's folder)
 *   data-feed     "off" to hide the vertical feed button
 *   data-target   CSS selector of the element to place the player after
 *   data-video    force a video id (for test pages)
 * Pages without a video in the manifest are left untouched.
 */
(function () {
  'use strict';
  if (window.__topGeniusLoaded) return;
  window.__topGeniusLoaded = true;

  // ---- Videos made by TOP Genius for the pilot (path -> video) ----
  var VIDEOS = {
 "/mx/finanzas-personales/la-magia-del-interes-compuesto-como-hacer-que-tu-dinero-crezca-solo": {
  "id": "tf-interes-compuesto",
  "title": "La magia del interés compuesto",
  "lang": "es",
  "site": "topfinanzas",
  "dur": 29.0,
  "path": "/mx/finanzas-personales/la-magia-del-interes-compuesto-como-hacer-que-tu-dinero-crezca-solo"
 },
 "/mx/finanzas-personales/5-tipos-de-apps-que-te-ayudaran-a-administrar-mejor-tu-dinero": {
  "id": "tf-apps-dinero",
  "title": "5 tipos de apps para administrar tu dinero",
  "lang": "es",
  "site": "topfinanzas",
  "dur": 29.0,
  "path": "/mx/finanzas-personales/5-tipos-de-apps-que-te-ayudaran-a-administrar-mejor-tu-dinero"
 },
 "/mx/finanzas-personales/finanzas-personales-en-quincena-que-hacer-y-que-evitar-con-tu-sueldo": {
  "id": "tf-quincena",
  "title": "Tu quincena: qué hacer y qué evitar",
  "lang": "es",
  "site": "topfinanzas",
  "dur": 29.0,
  "path": "/mx/finanzas-personales/finanzas-personales-en-quincena-que-hacer-y-que-evitar-con-tu-sueldo"
 },
 "/mx/finanzas-personales/finanzas-personales-en-mexico-10-reglas-de-oro-para-una-vida-sin-estres-financiero": {
  "id": "tf-10-reglas",
  "title": "10 reglas de oro para tus finanzas",
  "lang": "es",
  "site": "topfinanzas",
  "dur": 29.0,
  "path": "/mx/finanzas-personales/finanzas-personales-en-mexico-10-reglas-de-oro-para-una-vida-sin-estres-financiero"
 },
 "/mx/finanzas-personales/aumento-de-sueldo-la-guia-definitiva-de-finanzas-personales-para-no-malgastar-tu-dinero": {
  "id": "tf-aumento",
  "title": "¿Te subieron el sueldo? No lo malgastes",
  "lang": "es",
  "site": "topfinanzas",
  "dur": 29.0,
  "path": "/mx/finanzas-personales/aumento-de-sueldo-la-guia-definitiva-de-finanzas-personales-para-no-malgastar-tu-dinero"
 },
 "/personal-finance/creating-a-budget-youll-actually-stick-to": {
  "id": "bb-budget",
  "title": "A budget you'll actually stick to",
  "lang": "en",
  "site": "budgetbee",
  "dur": 29.0,
  "path": "/personal-finance/creating-a-budget-youll-actually-stick-to"
 },
 "/personal-finance/getting-out-of-debt": {
  "id": "bb-debt",
  "title": "A practical guide to getting out of debt",
  "lang": "en",
  "site": "budgetbee",
  "dur": 29.0,
  "path": "/personal-finance/getting-out-of-debt"
 },
 "/personal-finance/how-to-ask-for-a-raise": {
  "id": "bb-raise",
  "title": "How to confidently ask for a raise",
  "lang": "en",
  "site": "budgetbee",
  "dur": 29.0,
  "path": "/personal-finance/how-to-ask-for-a-raise"
 },
 "/personal-finance/inflation-proof-your-life": {
  "id": "bb-inflation",
  "title": "Inflation-proof your life",
  "lang": "en",
  "site": "budgetbee",
  "dur": 29.0,
  "path": "/personal-finance/inflation-proof-your-life"
 },
 "/personal-finance/money-management-for-beginners": {
  "id": "bb-beginners",
  "title": "Money management for beginners",
  "lang": "en",
  "site": "budgetbee",
  "dur": 29.0,
  "path": "/personal-finance/money-management-for-beginners"
 }
};

  var SAMPLE_TAG = 'https://pubads.g.doubleclick.net/gampad/ads?iu=/21775744923/external/single_ad_samples&sz=640x480&cust_params=sample_ct%3Dlinear&ciu_szs=300x250%2C728x90&gdfp_req=1&output=vast&unviewed_position_start=1&env=vp&impl=s&correlator=';
  var IMA_SRC = 'https://imasdk.googleapis.com/js/sdkloader/ima3.js';

  var me = document.currentScript || (function () {
    var s = document.querySelectorAll('script[src*="genius-video"]'); return s[s.length - 1];
  })();
  var cfg = {
    base: (me && me.getAttribute('data-base')) || (me && me.src ? me.src.replace(/[^\/]*$/, '') + 'videos/' : 'videos/'),
    adUnit: me && me.getAttribute('data-ad-unit'),
    adTag: me && me.getAttribute('data-ad-tag'),
    feed: !(me && me.getAttribute('data-feed') === 'off'),
    target: me && me.getAttribute('data-target')
  };

  var path = location.pathname.replace(/\/+$/, '');
  var forced = me && me.getAttribute('data-video');
  var video = VIDEOS[path];
  if (forced) Object.keys(VIDEOS).forEach(function (k) { if (VIDEOS[k].id === forced) video = VIDEOS[k]; });
  if (!video) return;
  var es = video.lang === 'es';
  var L = es ? { label: 'Video', sum: 'Este artículo en 30 segundos', play: 'Ver video', feed: 'Ver en formato vertical', ad: 'Anuncio', close: 'Cerrar', next: 'Desliza para ver más', read: 'Seguir leyendo' }
             : { label: 'Video', sum: 'This article in 30 seconds', play: 'Watch video', feed: 'Watch in vertical', ad: 'Ad', close: 'Close', next: 'Swipe for more', read: 'Keep reading' };

  // ---- Measurement: GA4/GTM dataLayer + console ----
  function track(ev, extra) {
    var o = { event: 'top_genius_' + ev, tg_video: video.id, tg_site: video.site };
    if (extra) for (var k in extra) o[k] = extra[k];
    try { (window.dataLayer = window.dataLayer || []).push(o); } catch (e) {}
    try { if (window.gtag) window.gtag('event', o.event, o); } catch (e) {}
    if (window.console && /tgdebug/.test(location.search)) console.log('[TOP Genius]', o);
  }

  function adTagUrl(vertical) {
    var page = location.href.split('#')[0];
    if (cfg.adTag) return cfg.adTag.replace(/\[timestamp\]|\[correlator\]/g, Date.now()).replace(/\[description_url\]|\[url\]/g, encodeURIComponent(page));
    if (!cfg.adUnit) return SAMPLE_TAG + Date.now();
    return 'https://pubads.g.doubleclick.net/gampad/ads?iu=' + encodeURIComponent(cfg.adUnit) +
      '&sz=' + (vertical ? '1080x1920%7C640x480' : '640x360%7C640x480') +
      '&gdfp_req=1&output=vast&env=vp&impl=s&unviewed_position_start=1&plcmt=2&vpa=click&vpmute=0' +
      '&description_url=' + encodeURIComponent(page) + '&url=' + encodeURIComponent(page) + '&correlator=' + Date.now();
  }

  var imaPromise;
  function loadIMA() {
    if (window.google && google.ima) return Promise.resolve(true);
    if (imaPromise) return imaPromise;
    imaPromise = new Promise(function (res) {
      var s = document.createElement('script'); s.src = IMA_SRC; s.async = true;
      s.onload = function () { res(!!(window.google && google.ima)); };
      s.onerror = function () { res(false); };
      document.head.appendChild(s);
      setTimeout(function () { res(!!(window.google && google.ima)); }, 6000);
    });
    return imaPromise;
  }

  // Plays a pre-roll in `box` over `vid`, then resolves. Never blocks content on errors.
  function playPreroll(box, vid, vertical, muted) {
    return loadIMA().then(function (ok) {
      if (!ok) { track('ad_error', { tg_reason: 'ima_blocked' }); return; }
      return new Promise(function (done) {
        var finished = false;
        function finish(reason) { if (finished) return; finished = true; try { mgr && mgr.destroy(); } catch (e) {} adEl.remove(); if (reason) track('ad_error', { tg_reason: reason }); done(); }
        var adEl = document.createElement('div'); adEl.className = 'tg-adlayer'; box.appendChild(adEl);
        var mgr = null;
        var adc = new google.ima.AdDisplayContainer(adEl, vid);
        adc.initialize();
        var loader = new google.ima.AdsLoader(adc);
        loader.addEventListener(google.ima.AdErrorEvent.Type.AD_ERROR, function (e) { finish('load:' + (e.getError && e.getError().getErrorCode())); });
        loader.addEventListener(google.ima.AdsManagerLoadedEvent.Type.ADS_MANAGER_LOADED, function (e) {
          var st = new google.ima.AdsRenderingSettings(); st.restoreCustomPlaybackStateOnAdBreakComplete = true;
          mgr = e.getAdsManager(vid, st);
          mgr.addEventListener(google.ima.AdErrorEvent.Type.AD_ERROR, function () { finish('play'); });
          mgr.addEventListener(google.ima.AdEvent.Type.STARTED, function () { track('ad_start', { tg_format: vertical ? '9x16' : '16x9' }); });
          mgr.addEventListener(google.ima.AdEvent.Type.COMPLETE, function () { track('ad_complete'); });
          mgr.addEventListener(google.ima.AdEvent.Type.CONTENT_RESUME_REQUESTED, function () { finish(); });
          mgr.addEventListener(google.ima.AdEvent.Type.ALL_ADS_COMPLETED, function () { finish(); });
          try {
            var r = box.getBoundingClientRect();
            mgr.init(Math.round(r.width), Math.round(r.height), google.ima.ViewMode.NORMAL);
            if (muted) mgr.setVolume(0);
            mgr.start();
          } catch (err) { finish('start'); }
        });
        var req = new google.ima.AdsRequest();
        req.adTagUrl = adTagUrl(vertical);
        var r = box.getBoundingClientRect();
        req.linearAdSlotWidth = Math.round(r.width); req.linearAdSlotHeight = Math.round(r.height);
        req.nonLinearAdSlotWidth = Math.round(r.width); req.nonLinearAdSlotHeight = Math.round(r.height / 3);
        req.setAdWillAutoPlay(true); req.setAdWillPlayMuted(!!muted);
        track('ad_request', { tg_format: vertical ? '9x16' : '16x9' });
        loader.requestAds(req);
        setTimeout(function () { if (!mgr) finish('timeout'); }, 8000);
      });
    });
  }

  // ---- Styles ----
  var css = '' +
    '.tg-wrap{margin:24px 0;font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;clear:both}' +
    '.tg-box{position:relative;width:100%;aspect-ratio:16/9;background:#15111a;border-radius:12px;overflow:hidden}' +
    '.tg-box video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:#000}' +
    '.tg-poster{position:absolute;inset:0;border:0;padding:0;margin:0;cursor:pointer;background:#000 center/cover no-repeat;width:100%;height:100%}' +
    '.tg-poster::after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,.55),rgba(0,0,0,0) 55%)}' +
    '.tg-btn{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:2;display:flex;align-items:center;gap:10px;background:#2f6bff;color:#fff;border-radius:999px;padding:12px 22px 12px 16px;font:700 16px system-ui,Arial,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.35)}' +
    '.tg-btn i{width:0;height:0;border-left:14px solid #fff;border-top:9px solid transparent;border-bottom:9px solid transparent;margin-left:4px}' +
    '.tg-dur{position:absolute;right:12px;bottom:12px;z-index:2;color:#fff;font:600 13px system-ui,Arial;background:rgba(0,0,0,.6);border-radius:6px;padding:2px 7px}' +
    '.tg-adlayer{position:absolute;inset:0;z-index:5}' +
    '.tg-meta{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:8px;font-size:13px;color:#5b5563}' +
    '.tg-meta b{color:#2f6bff}' +
    '.tg-feedbtn{border:1.5px solid #e0287d;color:#e0287d;background:#fff;border-radius:999px;padding:6px 12px;font:700 13px system-ui,Arial;cursor:pointer;min-height:36px}' +
    '.tg-feed{position:fixed;inset:0;z-index:2147483000;background:#000;overflow-y:auto;scroll-snap-type:y mandatory;overscroll-behavior:contain}' +
    '.tg-slide{position:relative;height:100vh;height:100dvh;scroll-snap-align:start;display:flex;align-items:center;justify-content:center}' +
    '.tg-vbox{position:relative;height:100%;max-height:100%;aspect-ratio:9/16;max-width:100%;background:#000}' +
    '.tg-vbox video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}' +
    '.tg-vlink{position:absolute;left:16px;right:16px;bottom:28px;z-index:3;display:block;text-align:center;background:#fff;color:#15111a;text-decoration:none;font:700 15px system-ui,Arial;border-radius:999px;padding:10px}' +
    '.tg-x{position:fixed;top:14px;right:14px;z-index:2147483001;width:44px;height:44px;border-radius:50%;border:0;background:rgba(255,255,255,.9);font:700 22px system-ui;cursor:pointer}' +
    '.tg-hint{position:fixed;left:0;right:0;top:18px;z-index:2147483001;text-align:center;color:#fff;font:600 13px system-ui;text-shadow:0 1px 3px #000;pointer-events:none}';

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.textContent = html; return e; }

  function findSpot() {
    if (cfg.target) { var t = document.querySelector(cfg.target); if (t) return t; }
    var ph = document.getElementById('top-genius-video'); if (ph) return ph;
    var root = document.querySelector('article') || document.querySelector('main') || document.body;
    var ps = root.querySelectorAll('p');
    for (var i = 0; i < ps.length; i++) {
      var p = ps[i];
      if (p.textContent.trim().length > 80 && !p.closest('nav,header,footer,aside,figure')) return p;
    }
    return null;
  }

  function mount() {
    var spot = findSpot(); if (!spot) return;
    var st = el('style'); st.textContent = css; document.head.appendChild(st);
    var wrap = el('div', 'tg-wrap');
    var box = el('div', 'tg-box');
    var poster = el('button', 'tg-poster'); poster.type = 'button';
    poster.setAttribute('aria-label', L.play + ': ' + video.title);
    poster.style.backgroundImage = 'url("' + cfg.base + video.id + '-16x9.jpg")';
    var b = el('span', 'tg-btn'); b.appendChild(el('i')); b.appendChild(document.createTextNode(L.play)); poster.appendChild(b);
    var d = el('span', 'tg-dur', '0:' + ('0' + Math.round(video.dur)).slice(-2)); poster.appendChild(d);
    box.appendChild(poster);
    wrap.appendChild(box);
    var meta = el('div', 'tg-meta');
    var m1 = el('span'); var mb = el('b', null, 'TOP Genius'); m1.appendChild(mb); m1.appendChild(document.createTextNode(' · ' + L.sum)); meta.appendChild(m1);
    if (cfg.feed) { var fb = el('button', 'tg-feedbtn', '▮ ' + L.feed); fb.type = 'button'; fb.onclick = openFeed; meta.appendChild(fb); }
    wrap.appendChild(meta);
    if (spot.id === 'top-genius-video') spot.appendChild(wrap); else spot.parentNode.insertBefore(wrap, spot.nextSibling);
    track('impression');

    var seen = false;
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting && !seen) { seen = true; track('viewable'); io.disconnect(); } }); }, { threshold: .5 });
      io.observe(box);
    }
    loadIMA(); // warm up

    poster.onclick = function () {
      var vid = el('video'); vid.setAttribute('playsinline', ''); vid.controls = false; vid.preload = 'auto';
      vid.src = cfg.base + video.id + '-16x9.mp4';
      box.insertBefore(vid, poster); poster.remove();
      track('click');
      playPreroll(box, vid, false, false).then(function () {
        vid.controls = true;
        var pr = vid.play(); if (pr && pr.catch) pr.catch(function () {});
        track('play');
      });
      var q = {};
      vid.addEventListener('timeupdate', function () {
        if (!vid.duration) return; var f = vid.currentTime / vid.duration;
        [25, 50, 75].forEach(function (x) { if (f >= x / 100 && !q[x]) { q[x] = 1; track('progress', { tg_percent: x }); } });
      });
      vid.addEventListener('ended', function () { track('complete'); });
    };
  }

  // ---- Product 2: vertical feed with 9:16 ads ----
  function openFeed() {
    track('feed_open');
    var list = [video].concat(Object.keys(VIDEOS).map(function (k) { return VIDEOS[k]; }).filter(function (v) { return v.site === video.site && v.id !== video.id; }));
    var feed = el('div', 'tg-feed'); feed.setAttribute('role', 'dialog'); feed.setAttribute('aria-label', L.feed);
    var x = el('button', 'tg-x', '×'); x.setAttribute('aria-label', L.close);
    var hint = el('div', 'tg-hint', L.next);
    var vids = [];
    list.forEach(function (v, i) {
      var s = el('div', 'tg-slide'); var vb = el('div', 'tg-vbox');
      var vid = el('video'); vid.setAttribute('playsinline', ''); vid.muted = true; vid.loop = true; vid.preload = i < 2 ? 'auto' : 'none';
      vid.src = cfg.base + v.id + '-9x16.mp4'; vid.poster = cfg.base + v.id + '-9x16.jpg';
      vb.appendChild(vid);
      if (v.id !== video.id) { var a = el('a', 'tg-vlink', L.read + ' →'); a.href = v.path; vb.appendChild(a); }
      s.appendChild(vb); feed.appendChild(s);
      vids.push({ vid: vid, box: vb, v: v, ad: i > 0 && i % 2 === 0, adDone: false });
    });
    document.body.appendChild(feed); document.body.appendChild(x); document.body.appendChild(hint);
    var prevOverflow = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden';
    function close() { io.disconnect(); vids.forEach(function (o) { o.vid.pause(); }); feed.remove(); x.remove(); hint.remove(); document.documentElement.style.overflow = prevOverflow; track('feed_close'); }
    x.onclick = close;
    document.addEventListener('keydown', function k(e) { if (e.key === 'Escape') { close(); document.removeEventListener('keydown', k); } });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var o = vids.filter(function (z) { return z.box === e.target; })[0]; if (!o) return;
        if (e.isIntersecting) {
          track('feed_view', { tg_clip: o.v.id });
          if (o.ad && !o.adDone) { o.adDone = true; playPreroll(o.box, o.vid, true, true).then(function () { o.vid.play().catch(function () {}); }); }
          else o.vid.play().catch(function () {});
          setTimeout(function () { hint.style.display = 'none'; }, 2500);
        } else o.vid.pause();
      });
    }, { threshold: .6 });
    vids.forEach(function (o) { io.observe(o.box); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
