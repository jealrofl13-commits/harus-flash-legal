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
const VERSION = "d6b6ba2b4c0b4d37";
const BASE = "/harus-flash-legal/app/";
const PRECACHE = ["_expo/static/css/native-tabs.module-78b0f59737571f455720970791a36bdd.css","_expo/static/js/web/+not-found-ef1d15a4b623f6228c2c8acf894eeaa6.js","_expo/static/js/web/[cardId]-9fb35935e0252c94b63079087d37e59f.js","_expo/static/js/web/[category]-f4cc3494324dda60c07959587ebe994d.js","_expo/static/js/web/[id]-13232d7f619c1b79b742a591302be1c4.js","_expo/static/js/web/[id]-16303ecaef39f8b65c4db5af37414223.js","_expo/static/js/web/[id]-1f85b8b396c81e5ecab778784a65fe0e.js","_expo/static/js/web/[id]-369387991d02f91409c49da3fc8d313c.js","_expo/static/js/web/[id]-40de5c99f78d7664fa30f79915d46304.js","_expo/static/js/web/[id]-45c727dd986d624f7d336f976a72a23f.js","_expo/static/js/web/[id]-5de69f462855e9c903d68a75ff6fcc07.js","_expo/static/js/web/[id]-6b71866b8a3e67ca368f3d4156391dd4.js","_expo/static/js/web/[id]-6bab9c2b0df03783d99b603bac201fca.js","_expo/static/js/web/[subject]-78982d3970118fd6bed32938a19f1924.js","_expo/static/js/web/[type]-67b43d55d665c09b2a09b647251e01a7.js","_expo/static/js/web/__common-9a30799b3a31991c26c53ea1ef012db4.js","_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","_expo/static/js/web/_layout-104b7e027dea4c48c3159e4baf356d76.js","_expo/static/js/web/_layout-84bd83b9d3685a02062b333465e0940b.js","_expo/static/js/web/account-f92d2dcbe91da199ec5e3f9c379244c9.js","_expo/static/js/web/admin-8fa50a4c0e6ab4d4d446915a5207c66e.js","_expo/static/js/web/analyze-a0121a60a1ad35b31a751614fd309dc7.js","_expo/static/js/web/appearance-83467f05c280a35c287b46de6dae85a7.js","_expo/static/js/web/avatar-06e6b7d930853b41d1f623a69b0b5422.js","_expo/static/js/web/cards-460f304c58770fbb7d34c7f418b8b172.js","_expo/static/js/web/compartir-a25ee2a4eba0ea5928cddd1360b8776b.js","_expo/static/js/web/create-868e3bd7d13cb5f41532847751692df1.js","_expo/static/js/web/edit-4ee03f4d27b65a3711a35b39af1ba49a.js","_expo/static/js/web/edit-92d232710b3d325f816cd4804ddb04de.js","_expo/static/js/web/entry-e9acce446e3e52d2a9087c73cb777043.js","_expo/static/js/web/exam-0da0e67464c56af9cf85e2156fafac19.js","_expo/static/js/web/exam-7c6749652fe1a0dd521fd40dc3519691.js","_expo/static/js/web/explore-e255d24d981b56bb717409d09503627d.js","_expo/static/js/web/index-17b564feb0ef28152719a75f7fcc055d.js","_expo/static/js/web/index-20b9a9f1113d9232c4426b0a222d232d.js","_expo/static/js/web/index-39807a59a04977e70dd8bb80ca6e49fa.js","_expo/static/js/web/index-6a293944c372e47b151d2d4cc811d132.js","_expo/static/js/web/index-6ce00e1cd6db6111cd6f4f85bd3302a0.js","_expo/static/js/web/index-7a3f911e6e1bf3f6cba209696db1b889.js","_expo/static/js/web/index-ae347e7b3328e371f74822be0497351b.js","_expo/static/js/web/library-aadfb3299ccb9d7c2bb85bb16abe6e3e.js","_expo/static/js/web/new-7f8934ec24e4105ef496b3547852736f.js","_expo/static/js/web/notifications-2c2291d0d3d26c4f53f4e51634a12c35.js","_expo/static/js/web/privacy-b4fe08fe97f2c885e064f2eeb9e53747.js","_expo/static/js/web/profile-13f311fece319240116c432802e66799.js","_expo/static/js/web/received-e6f9a9b48053da7bc91c1bb80b48f4e0.js","_expo/static/js/web/requests-ab703c09c874fae3abe62daf90e964cb.js","_expo/static/js/web/reset-password-500499933cdac68bd6abbf93f3d69074.js","_expo/static/js/web/review-widget-73cb5181a881eb4cb4a986309e42a77e.js","_expo/static/js/web/review-widget-compact-171d0acf2f95e0bc9b92d54d42fc1035.js","_expo/static/js/web/review-widget-large-9fd9aa5c795e11e6c10c5dca3b9b65ae.js","_expo/static/js/web/session-9d555d4a57646012a234a5e3f0915809.js","_expo/static/js/web/share-b470293881e6366adbd9587b9ad90de9.js","_expo/static/js/web/study-d83e2f78b910d3e927125a88d4be3d90.js","_expo/static/js/web/subjects-f45b7b3c8cec669b51338efbf22ed116.js","_expo/static/js/web/topic-b3e7d26eeb0ab8bf6c68da9357b6ac7e.js","_expo/static/js/web/widget-images-ff6fe7fec112bcd209ae131ccdc78d69.js","_expo/static/js/web/worker-0fd498e1270f1f83e30b7e524d90a4b1.js","assets/assets/avatar/doctor.688108255d3209f5cc1edc2107a7bd01.png","assets/assets/images/icon.5fda4626d00724be5dfecd598456a6bd.png","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/MaterialCommunityIcons.6e435534bd35da5fef04168860a9b8fa.ttf","assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","assets/node_modules/expo-sqlite/web/wa-sqlite/wa-sqlite.5e61fe84c4a4f49e0b1a33661b45c791.wasm","compartir/index.html","favicon.ico","groups/index.html","icon-180.png","icon-192.png","icon-512.png","index.html","manifest.webmanifest","metadata.json","reset-password/index.html"];
/** Subconjunto indispensable para abrir la app. */
const CORE = ["_expo/static/css/native-tabs.module-78b0f59737571f455720970791a36bdd.css","_expo/static/js/web/__common-9a30799b3a31991c26c53ea1ef012db4.js","_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","_expo/static/js/web/entry-e9acce446e3e52d2a9087c73cb777043.js","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/MaterialCommunityIcons.6e435534bd35da5fef04168860a9b8fa.ttf","assets/node_modules/expo-sqlite/web/wa-sqlite/wa-sqlite.5e61fe84c4a4f49e0b1a33661b45c791.wasm","favicon.ico","icon-180.png","index.html","manifest.webmanifest"];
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
        // Sin `skipWaiting`: tomar el control con la app abierta dejaba colgada la siguiente recarga en Chromium.
        // Esta versión se activa sola cuando se cierra la app; mientras, la anterior ya sirve sus archivos (busca en
        // todas las cachés). En la primera instalación no hay versión anterior y se activa de inmediato.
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

  const offlineDocument = async (request) => {
    // Primero la caché de esta versión: `caches.match` empieza por la más antigua y abriría la app anterior.
    // Dentro de ella, la página de inicio es la copia más reciente: se renueva en cada apertura con internet.
    const own = await caches.open(CACHE);
    return (
      (await own.match(request, { ignoreSearch: true })) ??
      (await own.match(BASE)) ??
      (await caches.match(`${BASE}index.html`)) ??
      new Response(
        '<h1>HARUS FLASH</h1><p>Sin conexión. Abre la app una vez con internet para usarla sin conexión.</p>',
        {
          status: 503,
          headers: { 'Content-Type': 'text/html; charset=utf-8' },
        },
      )
    );
  };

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
