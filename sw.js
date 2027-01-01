// Offline cache for the Thailand guide app. Version changes on every build.
const V = 'th-e5cb86d6c523';
const FILES = ["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "img/appletv-s.jpg", "img/appletv.jpg", "img/bag1-s.jpg", "img/bag1.jpg", "img/bag2-s.jpg", "img/bag2.jpg", "img/beachmarket-s.jpg", "img/beachmarket.jpg", "img/benjakitti-s.jpg", "img/benjakitti.jpg", "img/bigeye-s.jpg", "img/bigeye.jpg", "img/bkk-terkep-s.jpg", "img/bkk-terkep.jpg", "img/bl-s.jpg", "img/bl.jpg", "img/bns-s.jpg", "img/bns.jpg", "img/bolt-banana-s.jpg", "img/bolt-banana.jpg", "img/bolt-homepro-s.jpg", "img/bolt-homepro.jpg", "img/bolt-mrdiy-s.jpg", "img/bolt-mrdiy.jpg", "img/boots-lips-s.jpg", "img/boots-lips.jpg", "img/bueang-s.jpg", "img/bueang.jpg", "img/bunbun-s.jpg", "img/bunbun.jpg", "img/cash-s.jpg", "img/cash.jpg", "img/chk2-s.jpg", "img/chk2.jpg", "img/cmsunday-s.jpg", "img/cmsunday.jpg", "img/coc-s.jpg", "img/coc.jpg", "img/comtam-s.jpg", "img/comtam.jpg", "img/dec-markers-s.jpg", "img/dec-markers.jpg", "img/dec-protect-s.jpg", "img/dec-protect.jpg", "img/dec-tennisbag-s.jpg", "img/dec-tennisbag.jpg", "img/diclo-dif-s.jpg", "img/diclo-dif.jpg", "img/diclo-vol-s.jpg", "img/diclo-vol.jpg", "img/edamame-ginbis-s.jpg", "img/edamame-ginbis.jpg", "img/edamame-s.jpg", "img/edamame-vfarm-s.jpg", "img/edamame-vfarm.jpg", "img/edamame.jpg", "img/esim-s.jpg", "img/esim.jpg", "img/fenistil-s.jpg", "img/fenistil-th.jpg", "img/fenistil.jpg", "img/foi-s.jpg", "img/foi.jpg", "img/fy-s.jpg", "img/fy.jpg", "img/goose-s.jpg", "img/goose.jpg", "img/gua-s.jpg", "img/gua.jpg", "img/hiex-terkep-s.jpg", "img/hiex-terkep.jpg", "img/hoka-s.jpg", "img/hoka.jpg", "img/ice-s.jpg", "img/ice.jpg", "img/jeg.jpg", "img/jomtien-s.jpg", "img/jomtien.jpg", "img/joyroom-s.jpg", "img/joyroom.jpg", "img/kaprow25-s.jpg", "img/kaprow25.jpg", "img/karipap-s.jpg", "img/karipap.jpg", "img/kch-s.jpg", "img/kch.jpg", "img/kk-s.jpg", "img/kk.jpg", "img/kmg-s.jpg", "img/kmg.jpg", "img/kohkood-s.jpg", "img/kohkood.jpg", "img/kosherbashuk-s.jpg", "img/kosherbashuk.jpg", "img/kp-s.jpg", "img/kp.jpg", "img/kpk-s.jpg", "img/kpk.jpg", "img/krapao-s.jpg", "img/krapao.jpg", "img/ks-s.jpg", "img/ks.jpg", "img/kt-s.jpg", "img/kt.jpg", "img/larb-s.jpg", "img/larb.jpg", "img/mango-s.jpg", "img/mango.jpg", "img/mel-s.jpg", "img/mel.jpg", "img/msm-s.jpg", "img/msm.jpg", "img/nodrama-s.jpg", "img/nodrama.jpg", "img/npn-s.jpg", "img/npn.jpg", "img/ntu-s.jpg", "img/ntu.jpg", "img/nypark-s.jpg", "img/nypark.jpg", "img/ollo-s.jpg", "img/ollo.jpg", "img/pan-s.jpg", "img/pan.jpg", "img/panini-s.jpg", "img/panini.jpg", "img/pattavikorn-s.jpg", "img/pattavikorn.jpg", "img/pattaya-kornyekek-s.jpg", "img/pattaya-kornyekek.jpg", "img/pattaya-terkep-s.jpg", "img/pattaya-terkep.jpg", "img/phukbus-s.jpg", "img/phukbus.jpg", "img/physicare-s.jpg", "img/physicare.jpg", "img/pier21-s.jpg", "img/pier21.jpg", "img/pinkgarden-s.jpg", "img/pinkgarden.jpg", "img/platinum-s.jpg", "img/platinum.jpg", "img/platinum2-s.jpg", "img/platinum2.jpg", "img/pnm-s.jpg", "img/pnm.jpg", "img/pokemon-cardland-s.jpg", "img/pokemon-cardland.jpg", "img/pom-s.jpg", "img/pom.jpg", "img/pork-s.jpg", "img/pork.jpg", "img/powerbank.jpg", "img/pp-s.jpg", "img/pp.jpg", "img/psi-s.jpg", "img/psi.jpg", "img/rabbit-s.jpg", "img/rabbit.jpg", "img/retreat-s.jpg", "img/retreat.jpg", "img/roti-s.jpg", "img/roti.jpg", "img/sakoo-s.jpg", "img/sakoo.jpg", "img/sampeng-s.jpg", "img/sampeng.jpg", "img/sangk-s.jpg", "img/sangk.jpg", "img/sea-s.jpg", "img/sea.jpg", "img/sealife-s.jpg", "img/sealife.jpg", "img/seoulbarber-s.jpg", "img/seoulbarber.jpg", "img/shamba-s.jpg", "img/shamba.jpg", "img/smarttravel-s.jpg", "img/smarttravel.jpg", "img/sourdough-s.jpg", "img/sourdough.jpg", "img/taiheng-s.jpg", "img/taiheng.jpg", "img/talatmai-s.jpg", "img/talatmai.jpg", "img/teenoi-s.jpg", "img/teenoi.jpg", "img/thong-s.jpg", "img/thong.jpg", "img/thu-s.jpg", "img/thu.jpg", "img/tkk2-s.jpg", "img/tkk2.jpg", "img/tops-eatery-s.jpg", "img/tops-eatery.jpg", "img/tyn-s.jpg", "img/tyn.jpg", "img/uspolo-label-s.jpg", "img/uspolo-label.jpg", "img/uspolo-s.jpg", "img/uspolo.jpg", "img/vasut-s.jpg", "img/vasut.jpg", "img/vasut2-s.jpg", "img/vasut2.jpg", "img/vatrefund.jpg", "img/vnapps-s.jpg", "img/vnapps.jpg", "img/xiaomi-steamer-s.jpg", "img/xiaomi-steamer.jpg", "img/yasmin-s.jpg", "img/yasmin.jpg", "img/zokni-s.jpg", "img/zokni.jpg"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'no-cache' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V && k !== 'th-fonts').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const url = new URL(r.url);
  if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.open('th-fonts').then(c => c.match(r).then(hit => hit || fetch(r).then(res => { c.put(r, res.clone()); return res; }))));
    return;
  }
  if (url.origin !== location.origin) return;
  if (url.pathname.endsWith('/contact.html')) return; // contact-saving page, not part of the guide
  if (r.mode === 'navigate') {
    // fresh page when online (3 s limit), cached copy otherwise
    e.respondWith(new Promise(resolve => {
      let done = false;
      const fallback = () => { if (!done) { done = true; caches.match('index.html').then(resolve); } };
      const t = setTimeout(fallback, 3000);
      // no-cache: GitHub Pages lets the browser reuse a page for 10 minutes otherwise
      fetch(r.url, { cache: 'no-cache', credentials: 'same-origin' }).then(res => {
        clearTimeout(t);
        if (!res.ok) return fallback();
        caches.open(V).then(c => c.put('index.html', res.clone()));
        if (!done) { done = true; resolve(res); }
      }).catch(() => { clearTimeout(t); fallback(); });
    }));
    return;
  }
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(hit => hit || fetch(r)));
});
