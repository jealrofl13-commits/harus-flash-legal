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
const VERSION = "648e49628cb00b1f";
const BASE = "/harus-flash-legal/app/";
const PRECACHE = ["_expo/static/css/native-tabs.module-78b0f59737571f455720970791a36bdd.css","_expo/static/js/web/+not-found-c5ffa0819976dc87caf470802aa30e73.js","_expo/static/js/web/[category]-d56039d8866d33995595fabf47d9b3fa.js","_expo/static/js/web/[id]-2ddfe1c2bdb1cad690614fa84357cbca.js","_expo/static/js/web/[id]-4e046ce89fd4f3cd6c857b74258e37e9.js","_expo/static/js/web/[id]-6d22437c5b25eacd112dada057af313c.js","_expo/static/js/web/[id]-980b69bfcde59284a73395f0464590d9.js","_expo/static/js/web/[id]-b793617f1438826fb7932cf62c4526b6.js","_expo/static/js/web/[id]-e684ba46981cfa35fc96107dff5de0ed.js","_expo/static/js/web/[id]-eba843823243af996592e763309d9ebf.js","_expo/static/js/web/[id]-eeefee704015792c71d3ab57b9ff47b5.js","_expo/static/js/web/[type]-32f6e1a319adcdb3bd4ba7953349649e.js","_expo/static/js/web/__common-fd2d9ad798aac6f7289d9f469f9ac77d.js","_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","_expo/static/js/web/_layout-2c84633dd7084a1a494f1063e4ffa996.js","_expo/static/js/web/_layout-823d81ebb912483e51c18e43bb7a82f7.js","_expo/static/js/web/account-568481c1530ebfc0c89b63f772182f46.js","_expo/static/js/web/admin-7a986da7e3709b52200009fc1ca95344.js","_expo/static/js/web/analyze-7d66d8911952f913370e1f6adc6a9088.js","_expo/static/js/web/appearance-d43896a08d1f837862b8a4c6104f4bcb.js","_expo/static/js/web/avatar-904ef8ba414a8f255c8643ebddd1dd04.js","_expo/static/js/web/compartir-08aa4561e36b101c3f1f8aa6439acdfa.js","_expo/static/js/web/create-da2d55d6329919d6f159de359eb64a7f.js","_expo/static/js/web/edit-05470cc8870abdc5e149b4a3f57641a2.js","_expo/static/js/web/entry-8c65d030dc5ebce9bfb30ad292337cd5.js","_expo/static/js/web/exam-595919d97d29dbf31a7bffdbe7b8b0eb.js","_expo/static/js/web/exam-f90d74390134b57a9c0f67a6fc808167.js","_expo/static/js/web/index-0bd957bef6bbaa8b994f7e92b0763cdf.js","_expo/static/js/web/index-26246097c38055b7dcb95dbaed0526c4.js","_expo/static/js/web/index-2f06c02e3b140401ce8918a6bde13ed6.js","_expo/static/js/web/index-691c841eff11314f249fe02727f53f27.js","_expo/static/js/web/index-8199f185be9da515eac163971d19ba85.js","_expo/static/js/web/index-cc85fa1c7178d127d6f84492705bf90c.js","_expo/static/js/web/library-b7f35758b81145c750e2b2a8753f4623.js","_expo/static/js/web/new-bbf4ac2e4769686078db16788269ecd2.js","_expo/static/js/web/privacy-ac4510ee8d27d7ad6ee003a729cc2fda.js","_expo/static/js/web/profile-c4f8569fd81ba80183cf8b8eee70a787.js","_expo/static/js/web/reset-password-4f0d55a65d092af646955f386ac40227.js","_expo/static/js/web/review-widget-compact-cd003572ef576cf6b1f949fa7f0495a0.js","_expo/static/js/web/review-widget-f6e5d674cc06f77efa606b361aebfbdc.js","_expo/static/js/web/review-widget-large-c8186aa1a56ba532132b782871bcb289.js","_expo/static/js/web/session-ee0cd05d9aa12da02dce963fc325efaa.js","_expo/static/js/web/study-e9cb9febfc97afc832a4bd7800616800.js","_expo/static/js/web/subjects-42c08fafe110b8596c339dbc99a6c7bb.js","_expo/static/js/web/topic-50ebb740dccf2a06a6e970e85f33106f.js","_expo/static/js/web/widget-images-612755b69149c89829b0870d52885bdb.js","_expo/static/js/web/worker-96403931ddbac5211e80a90190dc5c3b.js","assets/assets/avatar/doctor.688108255d3209f5cc1edc2107a7bd01.png","assets/assets/images/icon.8d892ef03dbd43e8d899c1d605ad42df.png","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/MaterialCommunityIcons.6e435534bd35da5fef04168860a9b8fa.ttf","assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","assets/node_modules/expo-sqlite/web/wa-sqlite/wa-sqlite.5e61fe84c4a4f49e0b1a33661b45c791.wasm","compartir/index.html","favicon.ico","groups/index.html","icon-180.png","icon-192.png","icon-512.png","index.html","manifest.webmanifest","metadata.json","reset-password/index.html"];
/** Subconjunto indispensable para abrir la app. */
const CORE = ["_expo/static/css/native-tabs.module-78b0f59737571f455720970791a36bdd.css","_expo/static/js/web/__common-fd2d9ad798aac6f7289d9f469f9ac77d.js","_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","_expo/static/js/web/entry-8c65d030dc5ebce9bfb30ad292337cd5.js","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/MaterialCommunityIcons.6e435534bd35da5fef04168860a9b8fa.ttf","assets/node_modules/expo-sqlite/web/wa-sqlite/wa-sqlite.5e61fe84c4a4f49e0b1a33661b45c791.wasm","favicon.ico","icon-180.png","index.html","manifest.webmanifest"];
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
