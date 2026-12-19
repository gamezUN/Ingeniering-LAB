/* Service worker de DAVID LAB
   - Guarda una copia de los archivos del propio sitio para abrir las misiones sin conexión.
   - Siempre intenta primero la red, así los cambios se ven en cuanto se publican.
   - No guarda nada de terceros (tipografías de Google, enlaces de referencia) ni datos personales.
   - Las bitácoras no pasan por aquí: viven en localStorage, en este navegador y dispositivo.

   Al cambiar archivos del sitio no hace falta tocar nada: la red tiene prioridad.
   Sube VERSION solo si agregas o quitas archivos de la lista BASE. */

const VERSION = "dl-v1";
const BASE = [
    "./",
    "index.html",
    "01-observacion.html",
    "02-fuerzas-palancas.html",
    "03-engranajes.html",
    "04-movimiento-friccion.html",
    "05-hidraulica.html",
    "06-electricidad.html",
    "07-magnetismo.html",
    "08-luz-sombras.html",
    "09-sistema-solar.html",
    "10-invento-final.html",
    "css/david-lab.css",
    "js/david-lab.js",
    "manifest.webmanifest",
    "assets/icons/icon-192.png",
    "assets/icons/favicon.svg"
];

self.addEventListener("install", function (e) {
    e.waitUntil(
        caches.open(VERSION)
            .then(function (c) { return c.addAll(BASE); })
            .then(function () { return self.skipWaiting(); })
    );
});

self.addEventListener("activate", function (e) {
    e.waitUntil(
        caches.keys()
            .then(function (claves) {
                return Promise.all(claves.filter(function (k) { return k !== VERSION; })
                    .map(function (k) { return caches.delete(k); }));
            })
            .then(function () { return self.clients.claim(); })
    );
});

self.addEventListener("fetch", function (e) {
    const req = e.request;
    const url = new URL(req.url);

    // Solo archivos del propio sitio y solo lectura
    if (req.method !== "GET" || url.origin !== self.location.origin) return;

    e.respondWith(
        fetch(req)
            .then(function (resp) {
                if (resp && resp.ok) {
                    const copia = resp.clone();
                    caches.open(VERSION).then(function (c) { c.put(req, copia); });
                }
                return resp;
            })
            .catch(function () {
                return caches.match(req).then(function (hit) {
                    return hit || caches.match("index.html");
                });
            })
    );
});
