// KH-SW-ON（這個記號不要刪：網頁看到它才會裝，看不到就把這裡整個拆掉）
// 離線和更新：頁面永遠先問網路，沒網路才拿存起來的那份；檔名帶內容代碼的程式和素材，內容不會變，存一次就不再下載。
// 出事時的總開關：把線上的 sw.js 換成「空檔案」（0 個字）。大家下一次打開網頁就會自己拆掉它、清掉存的東西，跟沒裝過一樣。
// 這個檔案是範本，__什麼__ 由 tools/build.mjs 填成這一版的內容；直接跑原始碼（沒打包）時不會用到它。
const BUILD = '20261228173131-13ac1ffa', APP = 'app-13ac1ffa0f.js', CORE = ["app-13ac1ffa0f.js","c-5FVT5YRQ.js","c-5L7XKHUS.js","c-6K2IRXIV.js","c-6VRRJXMZ.js","c-7BJDDCCM.js","c-DHGRLRXM.js","c-FWIMWE5K.js","c-SIHZLZ66.js","c-TKF4ME6U.js","c-VVIBXURG.js","c-VXZPIFA7.js","i18n-50b3432c2a.js","assets/poster-0dd8a4b8.jpg","assets/web-cp5-fdba2c00.woff2","assets/web-cp6-c9372b6a.woff2","assets/web-cp7-a9fe3364.woff2"], MORE = ["assets/a1-68ad1f7e.bin","assets/a2-1a2467be.bin","assets/a3-80d7bf53.bin","assets/a3m-f9ba6e0a.webp","assets/a4-7381777d.bin","assets/a4m-cb42830d.webp","assets/a5-2afacbf6.bin","assets/a5m-ff9db2c3.webp","assets/a6-d689323a.bin","assets/a6m-1daf79b3.webp","assets/c_at-a7f70bc3.webp","assets/c_brk-47ccb2ab.webp","assets/c_cab-b45b54f0.bin","assets/c_cob-30aa8c66.webp","assets/c_fs-afcd977c.webp","assets/c_geo-70a31760.bin","assets/c_grn-9e726cdd.webp","assets/c_hbf-4114f89a.webp","assets/c_lm-08e37dc7.webp","assets/c_pav-4299410a.webp","assets/c_pln-36cc10c2.webp","assets/c_probe-53cc5ac2.json","assets/c_slt-22ed06a2.webp","assets/c_stn-1e27fb59.webp","assets/c_wal-a8dcc026.webp","assets/h_asp-be97e93a.webp","assets/h_at-12f045d0.webp","assets/h_bd0-733971fb.webp","assets/h_bd1-c42c62e9.webp","assets/h_bd2-535d8850.webp","assets/h_bd3-daefd312.webp","assets/h_bter-3c20760a.webp","assets/h_cab-5e06c336.bin","assets/h_con-3897a8c2.webp","assets/h_dter-fc84a72b.webp","assets/h_foam-5034bbf2.webp","assets/h_fs-99af89a0.webp","assets/h_geo-274a0837.bin","assets/h_lm-2e7acb04.webp","assets/h_probe-b83c799e.json","assets/h_red-995500f7.webp","assets/h_sofa-e6a3ddce.webp","assets/h_wood-0261fb23.webp","assets/moves-c7245bd8.json","assets/p_acei-5716be19.webp","assets/p_at-1f92d030.webp","assets/p_awal-5159e1e6.webp","assets/p_bd0-4ff51cf6.webp","assets/p_bd1-356c276c.webp","assets/p_bd2-74394d46.webp","assets/p_bd3-5b1d2073.webp","assets/p_cab-8e7b04f7.bin","assets/p_carp-7afd9556.webp","assets/p_fs-e7505d6c.webp","assets/p_geo-dbc82840.bin","assets/p_lm-07ce852f.webp","assets/p_nvt-9152c106.webp","assets/p_probe-d256feef.json","assets/p_red-dcbc010f.webp","assets/poster1-fe123b2c.jpg","assets/poster2-b3bc0d0e.jpg","assets/shop0-703f85f8.webp","assets/shop1-bcb69092.webp","assets/shop2-996101a2.webp"]; // CORE：打開就要的程式；MORE：場館和角色，用到才存
const HOME = new URL('./', self.location.href).href, ROOT = new URL(HOME).pathname, PRE = 'kh|' + ROOT + '|'; // 同一個網域還有別的網頁，存放區的名字帶自己的路徑，只動自己的
const FILES = PRE + 'files', PAGE = PRE + 'page|' + BUILD, META = PRE + 'meta', HASHED = /^(?:\w+-[\w-]+\.js|assets\/[\w-]+-[0-9a-f]{8}\.\w+)$/, all = new Set([...CORE, ...MORE]);
const good = (r, n) => r && r.status === 200 && r.type === 'basic' && !r.redirected && (!/\.js$/.test(n) || /javascript/.test(r.headers.get('content-type') || '')) && (!/\.json$/.test(n) || /json/.test(r.headers.get('content-type') || '')); // 飯店 Wi-Fi 的登入頁、錯誤頁不能存進來
const put = async (n, how) => { const F = await caches.open(FILES), u = HOME + n; if (await F.match(u, { ignoreVary: true })) return true; const r = await fetch(u, { cache: how || 'default' }); if (!good(r, n)) throw Error(n + ' ' + r.status); await F.put(u, r); return true; };

self.addEventListener('install', e => e.waitUntil((async () => { // 這一版的程式全部到齊、頁面也確定是這一版，才算裝好；少一樣就不裝，下次再試，所以不會新舊混在一起
  await Promise.all(CORE.map(n => put(n))); const r = await fetch(HOME, { cache: 'no-store' }), t = await r.text(); if (!r.ok || !t.includes(APP)) throw Error('線上的頁面還不是這一版');
  await (await caches.open(PAGE)).put(HOME, new Response(t, { headers: { 'content-type': 'text/html; charset=utf-8' } })); await self.skipWaiting();
})()));

self.addEventListener('activate', e => e.waitUntil((async () => { // 換手：留這一版和上一版的檔案（有人還開著上一版），再舊的刪掉
  const M = await caches.open(META), was = await M.match(HOME + 'list').then(r => r && r.json()).catch(() => null), old = was ? was.b === BUILD ? was.p || [] : was.f || [] : [], keep = new Set([...all, ...old]), F = await caches.open(FILES);
  for (const q of await F.keys()) if (!keep.has(q.url.slice(HOME.length))) await F.delete(q);
  await M.put(HOME + 'list', new Response(JSON.stringify({ b: BUILD, f: [...all], p: old }))); for (const k of await caches.keys()) if (k.startsWith(PRE + 'page|') && k !== PAGE) await caches.delete(k);
  await self.clients.claim(); for (const c of await self.clients.matchAll({ type: 'window' })) c.postMessage({ k: 'ver', b: BUILD });
})()));

self.addEventListener('message', e => { const d = e.data || {}; if (d.k === 'ver') e.source?.postMessage({ k: 'ver', b: BUILD }); else if (d.k === 'keep' && Array.isArray(d.u)) e.waitUntil((async () => { for (const n of d.u.slice(0, 80)) if (all.has(n)) await put(n, 'force-cache').catch(() => { }); })()); }); // keep：第一次打開時這裡還沒上工，網頁把剛才下載過的檔名告訴我，補存起來

async function page(u) { // 頁面：先問網路，4 秒沒回應或斷線才用存的
  const old = () => caches.open(PAGE).then(c => c.match(HOME)).catch(() => undefined), net = fetch(u, { cache: 'no-cache', redirect: 'manual' }).then(async r => r.status >= 500 ? await old() || r : r); let t;
  const late = new Promise(ok => { t = setTimeout(async () => { const c = await old(); if (c) ok(c); }, 4000); }); try { return await Promise.race([net, late]); } catch (e) { const c = await old(); if (c) return c; throw e; } finally { clearTimeout(t); }
}
async function file(e, n) { // 程式和素材：存過就直接用；沒存過就下載，順便存起來。存放區壞了或滿了也照樣能玩
  let F = null; try { F = await caches.open(FILES); const c = await F.match(HOME + n, { ignoreVary: true }); if (c) return c; } catch { F = null; }
  const r = await fetch(e.request); if (F && good(r, n)) { const k = r.clone(); e.waitUntil(F.put(HOME + n, k).catch(() => { })); } return r;
}
self.addEventListener('fetch', e => { // 只管自己資料夾裡的頁面和帶代碼的檔案。YouTube、中繼、字型、同網域的其他網頁一律不碰
  const q = e.request; if (q.method !== 'GET' || !q.url.startsWith(HOME)) return; const u = new URL(q.url), n = u.pathname.slice(ROOT.length);
  if (q.mode === 'navigate') { u.hash = ''; if (n === '' || n === 'index.html') e.respondWith(page(u.href)); else if (n === 'obs.html') e.respondWith(fetch(u.href, { cache: 'no-cache', redirect: 'manual' }).catch(() => fetch(q))); } /* 以前放進 OBS 的那一頁（現在是空白的）：每次都問網站，永遠不拿存的 */ else if (HASHED.test(n)) e.respondWith(file(e, n));
});
