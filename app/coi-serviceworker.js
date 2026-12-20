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
const VERSION = "191c3f057657c264";
const BASE = "/harus-flash-legal/app/";
const PRECACHE = ["_expo/static/css/native-tabs.module-78b0f59737571f455720970791a36bdd.css","_expo/static/js/web/+not-found-1bbfcae769d7f1ce0481f06f92802f3b.js","_expo/static/js/web/[cardId]-1a1295b3538cca8206dccca647e44666.js","_expo/static/js/web/[category]-fd1d159c991611d7f227965b93a893a3.js","_expo/static/js/web/[id]-040d2d952d45fe7da054432b795d9e55.js","_expo/static/js/web/[id]-39b0c386fde6bde61dbafc609455bf5a.js","_expo/static/js/web/[id]-426754d25da0d175e06e845e91ca9e9f.js","_expo/static/js/web/[id]-5fefcf8a0a3a9142bf6ecf263a096e7e.js","_expo/static/js/web/[id]-6753cd3c8de1398348d0bb5307419330.js","_expo/static/js/web/[id]-97b75d0f047c4032d342ffdf084c9ede.js","_expo/static/js/web/[id]-b458ca95a049c59558c0c8d86cb97f8e.js","_expo/static/js/web/[id]-b5e62064cac4e64b687d0b5b43ee10ee.js","_expo/static/js/web/[id]-f83483c9a8865f92247743ab598ab223.js","_expo/static/js/web/[type]-b8557e09a815b228bf55263efd5e8aae.js","_expo/static/js/web/__common-a9481bf6be9f713f9d9555f4e6ff2947.js","_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","_expo/static/js/web/_layout-02af9533ec5893176f67e27098b6be2f.js","_expo/static/js/web/_layout-39da524ba7ba168587858069985eea50.js","_expo/static/js/web/account-bd368a944483774c5f2f77c6b246065b.js","_expo/static/js/web/admin-12d2b30e83fe8bd009df74b5d0d580dd.js","_expo/static/js/web/analyze-96223c7561770415814b2d28f2e2d6f6.js","_expo/static/js/web/appearance-ba1596b3db6df4bd23b82c000a761c0b.js","_expo/static/js/web/avatar-4e9a169eaa81beef69617e5092b73fbe.js","_expo/static/js/web/compartir-7cf3925c6d9aabdd2659ff45366fb78d.js","_expo/static/js/web/create-a0fc4712820a6a08f9d27a9183177d27.js","_expo/static/js/web/edit-2c4c0bb4f5299f3e66e98181484f5453.js","_expo/static/js/web/edit-36345348cc4da498baa044fa0d52d36a.js","_expo/static/js/web/entry-f62a51efcbbe0d4824062b83d0b8ae2a.js","_expo/static/js/web/exam-c206b0e87f98771ef3fe9e6301514022.js","_expo/static/js/web/exam-e0350f5749c0f4bd1840d8e65d4b3e4f.js","_expo/static/js/web/explore-af7379696dda4e77f9305d4663da2fed.js","_expo/static/js/web/index-1e55bec5e90e55fe280f670b99c1f52c.js","_expo/static/js/web/index-1fae14394584922321faba7e3027bfa5.js","_expo/static/js/web/index-3a072bc00beb32925a241355fc3b8499.js","_expo/static/js/web/index-4d007849f6d1cdef0a04dc88e9f16933.js","_expo/static/js/web/index-c67c17886d2275f60a8e31984090336d.js","_expo/static/js/web/index-fd18ececf83fde471dd98ca8f7e3b8c8.js","_expo/static/js/web/library-f87cf4eb5ebba969cf5be7c41a746cd3.js","_expo/static/js/web/new-cc9c87255c550ece5b1ca8c496085749.js","_expo/static/js/web/notifications-44e16c50f2e4847acf025a4d4eb7a8eb.js","_expo/static/js/web/privacy-3b5325f99ab8dea57b86aa7e59f414a9.js","_expo/static/js/web/profile-8187a5096299ffdc1e92603bedd5e72c.js","_expo/static/js/web/received-fc1cae9a3638c16df2f1899bf984a02c.js","_expo/static/js/web/requests-5593dc4a8619527bbd7400213b5474b4.js","_expo/static/js/web/reset-password-2b78817160b7e56eedb1c22ddc806e97.js","_expo/static/js/web/review-widget-511e952af15bc89abd3a9a6cdf3e1716.js","_expo/static/js/web/review-widget-compact-d446a463dd33c45076d2fef69e66a2a0.js","_expo/static/js/web/review-widget-large-6de40a68925b35407b190b665c5bdd3a.js","_expo/static/js/web/session-68a9b542781d32ab895b5ddb33705eb8.js","_expo/static/js/web/share-2923456f5702c6e01da37e08f6a7cb37.js","_expo/static/js/web/study-6586f371b2aa948117343b2349ae6019.js","_expo/static/js/web/subjects-d12d0b295c4654dc10e7d7b9b6b28087.js","_expo/static/js/web/topic-6bc374c394e45e1435c9b6a96227e31d.js","_expo/static/js/web/widget-images-94af6a36eaf1704eced7bef2587b14d4.js","_expo/static/js/web/worker-ed940aa3b23b5cb55f6d41e32161f3b6.js","assets/assets/avatar/doctor.688108255d3209f5cc1edc2107a7bd01.png","assets/assets/images/icon.5fda4626d00724be5dfecd598456a6bd.png","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/MaterialCommunityIcons.6e435534bd35da5fef04168860a9b8fa.ttf","assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","assets/node_modules/expo-sqlite/web/wa-sqlite/wa-sqlite.5e61fe84c4a4f49e0b1a33661b45c791.wasm","compartir/index.html","favicon.ico","groups/index.html","icon-180.png","icon-192.png","icon-512.png","index.html","manifest.webmanifest","metadata.json","reset-password/index.html"];
/** Subconjunto indispensable para abrir la app. */
const CORE = ["_expo/static/css/native-tabs.module-78b0f59737571f455720970791a36bdd.css","_expo/static/js/web/__common-a9481bf6be9f713f9d9555f4e6ff2947.js","_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","_expo/static/js/web/entry-f62a51efcbbe0d4824062b83d0b8ae2a.js","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/MaterialCommunityIcons.6e435534bd35da5fef04168860a9b8fa.ttf","assets/node_modules/expo-sqlite/web/wa-sqlite/wa-sqlite.5e61fe84c4a4f49e0b1a33661b45c791.wasm","favicon.ico","icon-180.png","index.html","manifest.webmanifest"];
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
