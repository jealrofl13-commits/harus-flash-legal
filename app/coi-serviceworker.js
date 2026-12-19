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
 * pwa.mjs sustituye __VERSION__, __BASE__ y __PRECACHE__ al construir.
 */
const VERSION = "c06c184540e6c569";
const BASE = "/harus-flash-legal/app/";
const PRECACHE = ["_expo/static/css/native-tabs.module-78b0f59737571f455720970791a36bdd.css","_expo/static/js/web/+not-found-c5ffa0819976dc87caf470802aa30e73.js","_expo/static/js/web/[category]-823e28a9962e46c463f79903c6d88eb6.js","_expo/static/js/web/[id]-2b31339f5364de949f0fb75d563e7198.js","_expo/static/js/web/[id]-562bfc4909fb9b7a4175614ea4148b12.js","_expo/static/js/web/[id]-5644a99c57072e7a733285f274e31fa8.js","_expo/static/js/web/[id]-574eed24b52bd6d95197642064cdf2c9.js","_expo/static/js/web/[id]-5c229ec1cad6f422b2042686e79167c4.js","_expo/static/js/web/[id]-9713f931dea327cda6ec139ec3f5bb0f.js","_expo/static/js/web/[id]-ac875bf38883c5ae4a6359cade1a338f.js","_expo/static/js/web/[id]-acc5da2cdc2bdbfe9c16375632efe6b7.js","_expo/static/js/web/[type]-456aba3dddfad5c95855275cf5ed5cb1.js","_expo/static/js/web/__common-de260f8b282b6ba8e035cbfd7dfedf9a.js","_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","_expo/static/js/web/_layout-23f8e01ea6817187799afbab2ba9f7a3.js","_expo/static/js/web/_layout-2c84633dd7084a1a494f1063e4ffa996.js","_expo/static/js/web/account-a68fbff82ed382db4237f30699eeabf3.js","_expo/static/js/web/admin-718e58afa3fc04ba3e5f4860007b16fe.js","_expo/static/js/web/analyze-a4bebf46752d0c2724a575bceffc298e.js","_expo/static/js/web/appearance-cfd4c2345f74781d2a8bed69adc2aabe.js","_expo/static/js/web/avatar-890dccb2d56165b3f1fb044033b252ec.js","_expo/static/js/web/compartir-71b40a9fc52a8a75d5726dfc30145c10.js","_expo/static/js/web/create-da2d55d6329919d6f159de359eb64a7f.js","_expo/static/js/web/edit-b1ce44cb583fdf2d4ca89e18361f320d.js","_expo/static/js/web/entry-ceed9ed8fedb470790d7763bbced63f6.js","_expo/static/js/web/exam-812f8db9dbe9beeefdedbeabb440934b.js","_expo/static/js/web/exam-874c8f9991cb5ff17669fa0c36d841c2.js","_expo/static/js/web/index-5b595ed2a43db21632f5f2b6995c61a0.js","_expo/static/js/web/index-84656e431aa1a7a837facaf6d8d25212.js","_expo/static/js/web/index-9a723fb51a00980972a254719b60b43d.js","_expo/static/js/web/index-ac95936f20c554bfafb39d3380792c70.js","_expo/static/js/web/index-e7926bcb01753c684f3d5dc2f6f22d4f.js","_expo/static/js/web/index-efc642b43d4e38822fb938cd3873dafe.js","_expo/static/js/web/library-a6532b6d9e6826e84c25ed1ae9cb917f.js","_expo/static/js/web/new-d4d1a7302c7db79701e4b19ecd379f7a.js","_expo/static/js/web/privacy-d2f02ae3f34fb1c0de134e1adb532721.js","_expo/static/js/web/profile-e87f3faabb7749c5b78b9816d3fa3e66.js","_expo/static/js/web/reset-password-e4e2f11aa61f54605cdb4b603d0296fc.js","_expo/static/js/web/review-widget-312c38215251d97a544a8cf2f074a176.js","_expo/static/js/web/review-widget-compact-ad2b992657b68e4067d7f76bf0f1c6b2.js","_expo/static/js/web/review-widget-large-ab346068b6d809d8c392ef5cd1e676fc.js","_expo/static/js/web/session-e485b24ed7338a22c8040f96e5e3ed97.js","_expo/static/js/web/study-e8f06ad8e3f52f67059618e715c800a3.js","_expo/static/js/web/subjects-5bfa696bea838a65723a7042d011fa71.js","_expo/static/js/web/topic-0736e6c0acc479504077309e34bbbc5a.js","_expo/static/js/web/widget-images-b1ba3319737f6600cbef65e58d54f4a0.js","_expo/static/js/web/worker-c27503e874e2140b936001327775325d.js","assets/assets/avatar/doctor.688108255d3209f5cc1edc2107a7bd01.png","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/MaterialCommunityIcons.6e435534bd35da5fef04168860a9b8fa.ttf","assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","assets/node_modules/expo-sqlite/web/wa-sqlite/wa-sqlite.5e61fe84c4a4f49e0b1a33661b45c791.wasm","compartir/index.html","favicon.ico","groups/index.html","icon-180.png","icon-192.png","icon-512.png","index.html","manifest.webmanifest","metadata.json","reset-password/index.html"];
const CACHE_PREFIX = 'harus-flash-app-';
const CACHE = `${CACHE_PREFIX}${VERSION}`;
/** Sin respuesta de la red en este tiempo, una navegación se sirve desde la caché. */
const NAVIGATION_TIMEOUT_MS = 4000;

let coepCredentialless = false;

if (typeof window === 'undefined') {
  self.addEventListener('install', (event) => {
    event.waitUntil(
      (async () => {
        const cache = await caches.open(CACHE);
        const results = await Promise.allSettled(
          PRECACHE.map(async (path) => {
            const url = `${BASE}${path}`;
            const response = await fetch(url, { cache: 'reload' });
            if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
            await cache.put(url, response);
            if (path === 'index.html') await cache.put(BASE, (await cache.match(url)).clone());
          }),
        );
        // Sin el documento principal la app no podría abrir sin red: la instalación se reintenta más tarde.
        if (!(await cache.match(`${BASE}index.html`))) throw new Error('No se pudo guardar index.html');
        const failed = results.filter((r) => r.status === 'rejected');
        if (failed.length) console.warn(`HARUS FLASH: ${failed.length} archivos no se guardaron sin conexión`);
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
