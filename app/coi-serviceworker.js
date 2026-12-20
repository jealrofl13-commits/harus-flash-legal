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
const VERSION = "33015189b775b4cd";
const BASE = "/harus-flash-legal/app/";
const PRECACHE = ["_expo/static/css/native-tabs.module-78b0f59737571f455720970791a36bdd.css","_expo/static/js/web/+not-found-1bbfcae769d7f1ce0481f06f92802f3b.js","_expo/static/js/web/[cardId]-604a7e771555743db446d6cf67d59fca.js","_expo/static/js/web/[category]-2fceb0a3074cff7444c64cf654ba348b.js","_expo/static/js/web/[id]-1636f4dc0860373678495af8e3805024.js","_expo/static/js/web/[id]-5088984bbc128b8cb7e1c68a126c49cd.js","_expo/static/js/web/[id]-5e61ebcf4adb210548e2aa8ab05c7c1f.js","_expo/static/js/web/[id]-5fefcf8a0a3a9142bf6ecf263a096e7e.js","_expo/static/js/web/[id]-6418636ba81e36bd1f74690f1fec609d.js","_expo/static/js/web/[id]-8663ce796cfc881faa93b7a14e4a4d75.js","_expo/static/js/web/[id]-95fec06c3261da1d7200d223ab380cc2.js","_expo/static/js/web/[id]-98a8133899572144b43591ae8b455eb4.js","_expo/static/js/web/[id]-a3776a41bae3294aae246869a5adb973.js","_expo/static/js/web/[type]-ffb4e7b6955e94fb59e7d47b446e17eb.js","_expo/static/js/web/__common-73cbda466b55e9c5c6e517a1c94c6223.js","_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","_expo/static/js/web/_layout-02af9533ec5893176f67e27098b6be2f.js","_expo/static/js/web/_layout-d151f5045705a6fc2d29e01b0b5384ba.js","_expo/static/js/web/account-8b891e7d85335b05fe5bfd781123b8a9.js","_expo/static/js/web/admin-8a1588c54f4135bd8509a9ea3f482624.js","_expo/static/js/web/analyze-d8dcb8087e4669751542126976740696.js","_expo/static/js/web/appearance-ba1596b3db6df4bd23b82c000a761c0b.js","_expo/static/js/web/avatar-520bf180e569ebe0e1a9a0f25db90a2f.js","_expo/static/js/web/compartir-b0acfa470c5e9367c1de42a4398a2a28.js","_expo/static/js/web/create-266dfa5372615618b12835154396c132.js","_expo/static/js/web/edit-36345348cc4da498baa044fa0d52d36a.js","_expo/static/js/web/edit-7cd829f2126d275cba073cd3384a64fe.js","_expo/static/js/web/entry-75fa60f77a52a64a1b9a9bc2bb901523.js","_expo/static/js/web/exam-80897d78c909ef67e86ae2d7654f18ef.js","_expo/static/js/web/exam-b0811e128c426e3df47e8625bd707f9c.js","_expo/static/js/web/explore-8f0cb6d24a8a2f2ab2e43f28ff55c962.js","_expo/static/js/web/index-2ce19b6200a565881313055301a65af9.js","_expo/static/js/web/index-3a072bc00beb32925a241355fc3b8499.js","_expo/static/js/web/index-8e5a3fe339c24398ddb22d88bfb8453a.js","_expo/static/js/web/index-921346b5e73ba8cc97853b89b5d585ea.js","_expo/static/js/web/index-c67c17886d2275f60a8e31984090336d.js","_expo/static/js/web/index-fd18ececf83fde471dd98ca8f7e3b8c8.js","_expo/static/js/web/library-79316a09028a6178460f24a9a3325c02.js","_expo/static/js/web/new-04c62510eb192880b03aef8076607df6.js","_expo/static/js/web/notifications-69d3cb2bda1e9cf206adddca91a9b463.js","_expo/static/js/web/privacy-81b0c99792b5bd0044adf47e802ee638.js","_expo/static/js/web/profile-8187a5096299ffdc1e92603bedd5e72c.js","_expo/static/js/web/received-d36f4281a29914a42b6b950e6def5f31.js","_expo/static/js/web/requests-710676073c71ca137a5d0851b38db93e.js","_expo/static/js/web/reset-password-2b78817160b7e56eedb1c22ddc806e97.js","_expo/static/js/web/review-widget-511e952af15bc89abd3a9a6cdf3e1716.js","_expo/static/js/web/review-widget-compact-d446a463dd33c45076d2fef69e66a2a0.js","_expo/static/js/web/review-widget-large-6de40a68925b35407b190b665c5bdd3a.js","_expo/static/js/web/session-32c4db3aba312396ac7a01dc6a7ed57b.js","_expo/static/js/web/share-d72fb7f2855c71e0816a54e6ccf75040.js","_expo/static/js/web/study-6586f371b2aa948117343b2349ae6019.js","_expo/static/js/web/subjects-d12d0b295c4654dc10e7d7b9b6b28087.js","_expo/static/js/web/topic-0a2b8af2f923ebeab040609a6692e793.js","_expo/static/js/web/widget-images-94af6a36eaf1704eced7bef2587b14d4.js","_expo/static/js/web/worker-0077b600744e2edb00bf16cee70fb064.js","assets/assets/avatar/doctor.688108255d3209f5cc1edc2107a7bd01.png","assets/assets/images/icon.5fda4626d00724be5dfecd598456a6bd.png","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/MaterialCommunityIcons.6e435534bd35da5fef04168860a9b8fa.ttf","assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","assets/node_modules/expo-sqlite/web/wa-sqlite/wa-sqlite.5e61fe84c4a4f49e0b1a33661b45c791.wasm","compartir/index.html","favicon.ico","groups/index.html","icon-180.png","icon-192.png","icon-512.png","index.html","manifest.webmanifest","metadata.json","reset-password/index.html"];
/** Subconjunto indispensable para abrir la app. */
const CORE = ["_expo/static/css/native-tabs.module-78b0f59737571f455720970791a36bdd.css","_expo/static/js/web/__common-73cbda466b55e9c5c6e517a1c94c6223.js","_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","_expo/static/js/web/entry-75fa60f77a52a64a1b9a9bc2bb901523.js","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/MaterialCommunityIcons.6e435534bd35da5fef04168860a9b8fa.ttf","assets/node_modules/expo-sqlite/web/wa-sqlite/wa-sqlite.5e61fe84c4a4f49e0b1a33661b45c791.wasm","favicon.ico","icon-180.png","index.html","manifest.webmanifest"];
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
