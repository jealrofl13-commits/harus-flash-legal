/*
 * Service worker de la PWA de HARUS FLASH (se publica como `coi-serviceworker.js` para que las PWA ya instaladas
 * se actualicen solas: el navegador compara el archivo con el registrado y, si cambió, instala este).
 *
 * Hace dos cosas:
 * 1. Aísla el origen (COOP/COEP) como coi-serviceworker v0.1.7 (MIT, Guido Zuidhof y colaboradores): expo-sqlite
 *    necesita SharedArrayBuffer y GitHub Pages no permite configurar cabeceras.
 * 2. Funciona sin conexión: guarda en caché todos los archivos de la app al instalarse (precarga) y, sin red, abre
 *    la app desde la caché. Las tarjetas y el progreso no viven aquí: están en la base SQLite del navegador (OPFS).
 *
 * pwa.mjs sustituye __VERSION__, __BASE__, __PRECACHE__ y __CORE__ al construir.
 */
const VERSION = "0c35fe10031dcfb8";
const BASE = "/harus-flash-legal/app/";
const PRECACHE = ["_expo/static/css/native-tabs.module-78b0f59737571f455720970791a36bdd.css","_expo/static/js/web/+not-found-1c1a80fba632092a5cd62918927447cf.js","_expo/static/js/web/[cardId]-6e917368f9329aa3cea5cdbb63d42685.js","_expo/static/js/web/[category]-a42e19a8e2c510af217916f1a509bfd4.js","_expo/static/js/web/[id]-08f573a6353cb072c57b61a86959c10b.js","_expo/static/js/web/[id]-161772a9d48670b2474eca53650659b0.js","_expo/static/js/web/[id]-2496a111737a316e00b76b0182b45a76.js","_expo/static/js/web/[id]-4a9dbee753c4d7aab0c9ac1fff5d8d10.js","_expo/static/js/web/[id]-4b4954363b71b5c467f1db8f6f67f513.js","_expo/static/js/web/[id]-7ac124f21e3edc88fb3103903bb09bdd.js","_expo/static/js/web/[id]-a4ef8f078e528f766b7dbfbae51170ba.js","_expo/static/js/web/[id]-e1b6ef3223d24e97c5b01c0067a0241e.js","_expo/static/js/web/[type]-925195366f2b218d829b43edda67312c.js","_expo/static/js/web/__common-8db20fb5259bde8dc999e7d492be2b0f.js","_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","_expo/static/js/web/_layout-81256dd6caa43eeea01cdeecaf7f9a57.js","_expo/static/js/web/_layout-cc0c8034d8e25d6d7e784c4cdd24fe6c.js","_expo/static/js/web/account-6b0eae5df00e25c5a6619adaaa4e4cd9.js","_expo/static/js/web/admin-982722ca87b3a16e3f7bb368c9499171.js","_expo/static/js/web/analyze-ca16d87d025f2018a6d50d1c2c7073fe.js","_expo/static/js/web/appearance-30f1ce16825bbc2b4b02f9a001f66427.js","_expo/static/js/web/avatar-4a862b4e170c9f3ca06f36852224695c.js","_expo/static/js/web/compartir-69405c1c9bd6e6f470c97c92ae5ef362.js","_expo/static/js/web/create-718de04136403e351f1a752b50573bff.js","_expo/static/js/web/edit-bacb2d606cb1fe010ddd8c79ad73b413.js","_expo/static/js/web/entry-a05c5934e8dc142fc44b2b6a7032f874.js","_expo/static/js/web/exam-50e570c941bd0fbbb7d837422ec79dfb.js","_expo/static/js/web/exam-7343f3e72c05f9e857761e583e10c93a.js","_expo/static/js/web/index-0a673f764392ba670ca43e9cdf568110.js","_expo/static/js/web/index-105c39a8296812ff975cef51b5a32ca9.js","_expo/static/js/web/index-48175f6bd228936f4d2f57c64b3aa953.js","_expo/static/js/web/index-8324b6fab5376d6de21dc99e74523680.js","_expo/static/js/web/index-acea5f84e46ee6512a881c960093b0d5.js","_expo/static/js/web/index-f816bb920f89e6273f17a3235898f731.js","_expo/static/js/web/library-1fbd2e1ebecd2e759a41d68dfe683afa.js","_expo/static/js/web/new-28640b8194bbc8f72dda24452c6c2961.js","_expo/static/js/web/privacy-c1367212110ea6686d26e10cdd939671.js","_expo/static/js/web/profile-8adbe7c8c49db61499f804eae746cfec.js","_expo/static/js/web/reset-password-d3c46a3c71c5a145945d9e53e0022093.js","_expo/static/js/web/review-widget-88571f1b748ee837a6021badeb5c378c.js","_expo/static/js/web/review-widget-compact-8093bb94dcaae901f0dd0305cbc0d2f5.js","_expo/static/js/web/review-widget-large-f03efd987b1fb782b1af67fa5380d28b.js","_expo/static/js/web/session-a22b4c99d3ed7a70302d4eae4c3a1f29.js","_expo/static/js/web/study-2909c052920440fedd7fa91d65a10c4f.js","_expo/static/js/web/subjects-d8ac8c6073448e23f1dfef98f9cb9b71.js","_expo/static/js/web/topic-489af218c03f3292ca687d75f7d1782c.js","_expo/static/js/web/widget-images-70ae0d697737022351c85af9d77386e6.js","_expo/static/js/web/worker-cc5558fa4ed113b73fa3d36a6380bd00.js","assets/assets/avatar/doctor.688108255d3209f5cc1edc2107a7bd01.png","assets/assets/images/icon.5fda4626d00724be5dfecd598456a6bd.png","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/MaterialCommunityIcons.6e435534bd35da5fef04168860a9b8fa.ttf","assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","assets/node_modules/expo-sqlite/web/wa-sqlite/wa-sqlite.5e61fe84c4a4f49e0b1a33661b45c791.wasm","compartir/index.html","favicon.ico","groups/index.html","icon-180.png","icon-192.png","icon-512.png","index.html","manifest.webmanifest","metadata.json","reset-password/index.html"];
/** Subconjunto indispensable para abrir la app. */
const CORE = ["_expo/static/css/native-tabs.module-78b0f59737571f455720970791a36bdd.css","_expo/static/js/web/__common-8db20fb5259bde8dc999e7d492be2b0f.js","_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","_expo/static/js/web/entry-a05c5934e8dc142fc44b2b6a7032f874.js","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/MaterialCommunityIcons.6e435534bd35da5fef04168860a9b8fa.ttf","assets/node_modules/expo-sqlite/web/wa-sqlite/wa-sqlite.5e61fe84c4a4f49e0b1a33661b45c791.wasm","favicon.ico","icon-180.png","index.html","manifest.webmanifest"];
const CACHE_PREFIX = 'harus-flash-app-';
const CACHE = `${CACHE_PREFIX}${VERSION}`;
/** Sin respuesta de la red en este tiempo, una navegación se sirve desde la caché. */
const NAVIGATION_TIMEOUT_MS = 4000;

let coepCredentialless = false;

if (typeof window === 'undefined') {
  /** URL absoluta de un archivo de la precarga. */
  const urlOf = (path) => `${BASE}${path}`;

  /**
   * Guarda en la caché de esta versión los archivos que falten. Reanudable: lo ya guardado (en un intento
   * interrumpido, p. ej. si iOS cerró la app a mitad) no se vuelve a descargar, y los archivos con la misma huella
   * se copian de la versión anterior en lugar de bajarlos otra vez. Devuelve las rutas que no se pudieron guardar.
   */
  const fill = async (paths) => {
    const cache = await caches.open(CACHE);
    const queue = [...paths];
    const failed = [];
    const worker = async () => {
      for (let path = queue.shift(); path !== undefined; path = queue.shift()) {
        const url = urlOf(path);
        try {
          if (await cache.match(url)) continue;
          // index.html cambia en cada versión: siempre de la red. Los demás llevan huella en el nombre.
          const previous = path === 'index.html' ? undefined : await caches.match(url);
          const response = previous ?? (await fetch(url, { cache: 'reload' }));
          if (!response.ok) throw new Error(`HTTP ${response.status}`);
          await cache.put(url, response.clone());
          if (path === 'index.html') await cache.put(BASE, response);
        } catch {
          failed.push(path);
        }
      }
    };
    await Promise.all([worker(), worker(), worker(), worker()]);
    return failed;
  };

  const status = async () => {
    const cache = await caches.open(CACHE);
    let cached = 0;
    for (const path of PRECACHE) if (await cache.match(urlOf(path))) cached++;
    return { version: VERSION, total: PRECACHE.length, cached, ready: cached === PRECACHE.length };
  };

  self.addEventListener('install', (event) => {
    event.waitUntil(
      (async () => {
        // Lo indispensable para abrir la app (documento, código principal, base de datos, fuentes, estilos) debe
        // quedar completo antes de activar esta versión; si no, sigue la anterior y se reintenta en la próxima
        // apertura con internet, continuando donde se quedó.
        const failedCore = await fill(CORE);
        if (failedCore.length) throw new Error(`Faltan archivos indispensables: ${failedCore.join(', ')}`);
        await fill(PRECACHE);
        await self.skipWaiting();
      })(),
    );
  });

  self.addEventListener('activate', (event) => {
    event.waitUntil(
      (async () => {
        // Se conservan la versión nueva y la anterior (una pestaña abierta con la versión anterior aún puede pedir
        // sus archivos); las más viejas se borran.
        const names = (await caches.keys()).filter((n) => n.startsWith(CACHE_PREFIX) && n !== CACHE).sort();
        const stale = names.slice(0, Math.max(0, names.length - 1));
        await Promise.all(stale.map((n) => caches.delete(n)));
        await self.clients.claim();
      })(),
    );
  });

  self.addEventListener('message', (ev) => {
    if (!ev.data) return;
    if (ev.data.type === 'deregister') {
      self.registration
        .unregister()
        .then(() => self.clients.matchAll())
        .then((clients) => clients.forEach((client) => client.navigate(client.url)));
    } else if (ev.data.type === 'coepCredentialless') {
      coepCredentialless = ev.data.value;
    } else if (ev.data.type === 'offline-status') {
      // La app pregunta si ya puede abrirse sin conexión; si falta algo y hay red, lo completa.
      const port = ev.ports && ev.ports[0];
      ev.waitUntil(
        (async () => {
          let result = await status();
          if (!result.ready && ev.data.complete) {
            await fill(PRECACHE);
            result = await status();
          }
          if (port) port.postMessage(result);
        })(),
      );
    }
  });

  /** Copia la respuesta con las cabeceras de aislamiento (igual que coi-serviceworker). */
  const isolate = (response) => {
    if (!response || response.status === 0) return response;
    const headers = new Headers(response.headers);
    headers.set('Cross-Origin-Embedder-Policy', coepCredentialless ? 'credentialless' : 'require-corp');
    if (!coepCredentialless) headers.set('Cross-Origin-Resource-Policy', 'cross-origin');
    headers.set('Cross-Origin-Opener-Policy', 'same-origin');
    return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
  };

  const offlineDocument = async (request) =>
    (await caches.match(request, { ignoreSearch: true })) ??
    (await caches.match(`${BASE}index.html`)) ??
    new Response(
      '<h1>HARUS FLASH</h1><p>Sin conexión. Abre la app una vez con internet para usarla sin conexión.</p>',
      {
        status: 503,
        headers: { 'Content-Type': 'text/html; charset=utf-8' },
      },
    );

  /** Navegación: primero la red (versión más reciente); sin red o si tarda, la copia guardada. */
  const navigate = async (request) => {
    const network = fetch(request).then(async (response) => {
      if (response.ok) {
        const cache = await caches.open(CACHE);
        await cache.put(request.url.split('?')[0], response.clone());
      }
      return response;
    });
    const timeout = new Promise((resolve) => setTimeout(() => resolve(null), NAVIGATION_TIMEOUT_MS));
    try {
      const response = await Promise.race([network, timeout]);
      // GitHub Pages no conoce las rutas internas de la app (p. ej. /account al recargar): se abre la app guardada y
      // su enrutador muestra la pantalla pedida.
      if (response && response.status === 404) return await offlineDocument(request);
      if (response) return response;
      return await offlineDocument(request);
    } catch {
      return offlineDocument(request);
    }
  };

  /** Archivos de la app (llevan huella en el nombre): primero la caché; si falta, la red y se guarda. */
  const asset = async (request) => {
    const cached = await caches.match(request);
    if (cached) return cached;
    const response = await fetch(request);
    if (response.ok && response.type === 'basic') {
      const cache = await caches.open(CACHE);
      await cache.put(request, response.clone());
    }
    return response;
  };

  self.addEventListener('fetch', (event) => {
    const r = event.request;
    if (r.cache === 'only-if-cached' && r.mode !== 'same-origin') return;
    const url = new URL(r.url);
    const ours = url.origin === self.location.origin && url.pathname.startsWith(BASE);

    if (ours && r.method === 'GET') {
      event.respondWith(
        (r.mode === 'navigate' ? navigate(r) : asset(r)).then(isolate, (e) => {
          console.error(e);
          return Response.error();
        }),
      );
      return;
    }

    // Todo lo demás (Supabase, imágenes externas…) va a la red como en coi-serviceworker.
    const request = coepCredentialless && r.mode === 'no-cors' ? new Request(r, { credentials: 'omit' }) : r;
    event.respondWith(
      fetch(request)
        .then(isolate)
        .catch((e) => {
          console.error(e);
          return Response.error();
        }),
    );
  });
} else {
  (() => {
    const coi = {
      shouldRegister: () => true,
      shouldDeregister: () => false,
      coepCredentialless: () => !(window.chrome || window.netscape),
      doReload: () => window.location.reload(),
      quiet: true,
      ...window.coi,
    };
    const n = navigator;
    if (n.serviceWorker && n.serviceWorker.controller) {
      n.serviceWorker.controller.postMessage({ type: 'coepCredentialless', value: coi.coepCredentialless() });
      if (coi.shouldDeregister()) n.serviceWorker.controller.postMessage({ type: 'deregister' });
    }
    // Pide al navegador que no borre la base de datos ni los archivos guardados si le falta espacio.
    if (n.storage && n.storage.persist) n.storage.persist().catch(() => undefined);
    if (!coi.shouldRegister() || !window.isSecureContext || !n.serviceWorker) return;
    const isolated = window.crossOriginIsolated !== false;

    // Sin aislamiento la base de datos no puede abrir: en cuanto el service worker tome el control se recarga una vez.
    if (!isolated) {
      n.serviceWorker.addEventListener('controllerchange', () => coi.doReload());
    }
    n.serviceWorker.register(window.document.currentScript.src).then(
      (registration) => {
        if (!isolated && registration.active && !n.serviceWorker.controller) coi.doReload();
        // Busca una versión nueva cada vez que se abre la app (se aplica en la siguiente apertura).
        if (isolated) registration.update().catch(() => undefined);
      },
      (err) => !coi.quiet && console.error('Service worker no registrado:', err),
    );
  })();
}
