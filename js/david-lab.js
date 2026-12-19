/* DAVID LAB · comportamiento común
   - Dibuja el motivo ilustrado de cada mundo ([data-art]).
   - En el portal, marca las misiones que ya tienen notas guardadas ([data-log]).
   - Hace aparecer los elementos .reveal al hacer scroll.
   - Registra el service worker (sw.js) y maneja el botón "Instalar app".
   Todo es decorativo o de apoyo: sin este archivo las páginas siguen funcionando. */
(function () {
    "use strict";

    var V = 'viewBox="0 0 320 240" aria-hidden="true" focusable="false"';

    var ART = {
        // 01 · lupa de observación
        lens: '<svg ' + V + '><circle cx="130" cy="105" r="62"/><circle class="a" cx="130" cy="105" r="45" stroke-dasharray="3 9"/><path d="M110 105h40M130 85v40"/><path class="a" d="M176 151l72 62" stroke-width="12"/></svg>',

        // 02 · palanca con punto de apoyo
        lever: '<svg ' + V + '><path d="M20 200h280" class="fade"/><path d="M40 150L280 90" stroke-width="6"/><path class="a" d="M190 112l-26 88h52z"/><circle class="a" cx="52" cy="131" r="16"/><circle cx="262" cy="80" r="10"/></svg>',

        // 03 · dos engranajes (el pequeño gira más rápido)
        gears: '<svg ' + V + '><g class="spin" style="animation-duration:20s"><circle cx="115" cy="120" r="52" stroke-width="14" stroke-dasharray="10 9.1"/><circle cx="115" cy="120" r="40"/><circle class="a" cx="115" cy="120" r="10"/></g><g class="spin rev" style="animation-duration:13.8s"><circle class="a" cx="210" cy="150" r="36" stroke-width="12" stroke-dasharray="9.5 8.4"/><circle class="a" cx="210" cy="150" r="27"/><circle cx="210" cy="150" r="7"/></g></svg>',

        // 04 · rampa, bola y fricción
        ramp: '<svg ' + V + '><path d="M30 60L250 195"/><path d="M20 195h280" class="fade"/><circle class="a" cx="107" cy="95" r="14"/><path class="a" d="M70 70H36M82 86H44"/><path class="fade" d="M262 205l-8 10M244 205l-8 10M226 205l-8 10M280 205l-8 10"/></svg>',

        // 05 · dos cilindros conectados con líquido y pistones
        hydraulic: '<svg ' + V + '><g transform="translate(0 16)"><rect x="60" y="60" width="40" height="130"/><rect x="200" y="100" width="80" height="90"/><path d="M100 165h100M100 185h100"/><rect class="af" x="60" y="125" width="40" height="65" opacity=".35"/><rect class="af" x="200" y="150" width="80" height="40" opacity=".35"/><path class="a" d="M52 108h56M80 108V40M192 140h96M240 140V60" stroke-width="5"/><path class="a" d="M72 22l8 10 8-10"/><path class="a" d="M232 70l8-10 8 10"/></g></svg>',

        // 06 · circuito con pila, foco e interruptor abierto
        circuit: '<svg ' + V + '><path d="M60 70h80M180 70h80M260 70v40M260 150v20H60v-45M60 115V70"/><path d="M46 115h28M54 125h12" stroke-width="4"/><circle class="a" cx="160" cy="70" r="20"/><path class="a" d="M150 70q5-10 10 0t10 0"/><path class="a" d="M260 110l18 30"/></svg>',

        // 07 · imán de herradura y líneas de campo
        magnet: '<svg ' + V + '><path d="M90 100v60a70 70 0 0 0 140 0v-60" stroke-width="18"/><path class="a" d="M90 100v30" stroke-width="18"/><path class="a" stroke-dasharray="2 8" d="M90 88Q160 -12 230 88M108 88Q160 30 212 88M126 88Q160 62 194 88"/></svg>',

        // 08 · prisma que separa la luz y una onda de sonido
        light: '<svg ' + V + '><path d="M150 50l60 110H90z"/><path d="M20 120l97-10"/><path class="a" d="M117 110l69 6"/><path class="a" d="M186 116L300 90M186 116l114 2M186 116l114 30"/><path class="fade" d="M20 205q20-30 40 0t40 0 40 0 40 0 40 0 40 0 40 0"/></svg>',

        // 09 · Sol y órbitas con planetas
        orbit: '<svg ' + V + '><circle class="af" cx="160" cy="120" r="16"/><g class="orb" style="animation-duration:36s"><circle class="fade" cx="160" cy="120" r="45"/><circle class="af" cx="205" cy="120" r="5"/></g><g class="orb" style="animation-duration:60s"><circle class="fade" cx="160" cy="120" r="75"/><circle class="a" cx="208" cy="62" r="7"/><circle cx="220" cy="52" r="2.5"/></g><g class="orb" style="animation-duration:90s"><circle class="fade" cx="160" cy="120" r="105"/><circle cx="61" cy="84" r="6"/></g></svg>',

        // 10 · plano de diseño con una idea (foco) y cota
        blueprint: '<svg ' + V + '><rect class="fade" x="30" y="30" width="260" height="180" stroke-dasharray="2 8"/><circle class="a" cx="160" cy="100" r="36"/><path class="a" d="M150 112l10-20 10 20"/><path d="M146 140h28M150 150h20M154 160h12"/><path class="a" d="M160 40v12M105 62l8 8M215 62l-8 8M95 100h12M225 100h-12"/><path class="fade" d="M30 195h260M30 189v12M290 189v12"/></svg>'
    };

    function drawArt() {
        var nodes = document.querySelectorAll("[data-art]");
        for (var i = 0; i < nodes.length; i++) {
            var key = nodes[i].getAttribute("data-art");
            if (ART[key]) nodes[i].innerHTML = ART[key];
        }
    }

    // Las bitácoras de cada etapa se guardan con la clave "davidlab-<archivo>".
    function markLogs() {
        var cards = document.querySelectorAll("[data-log]");
        for (var i = 0; i < cards.length; i++) {
            try {
                var saved = localStorage.getItem("davidlab-" + cards[i].getAttribute("data-log"));
                var badge = cards[i].querySelector(".badge");
                if (saved && saved.trim() && badge) badge.hidden = false;
            } catch (e) { /* sin acceso a localStorage: no se marca nada */ }
        }
    }

    function reveal() {
        var items = document.querySelectorAll(".reveal");
        if (!("IntersectionObserver" in window)) {
            for (var i = 0; i < items.length; i++) items[i].classList.add("in");
            return;
        }
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
            });
        }, { threshold: 0.12 });
        items.forEach(function (el) { io.observe(el); });
    }

    drawArt();
    markLogs();
    reveal();

    // ---------- App instalable ----------
    var deferredInstall = null;
    var installButtons = function () { return document.querySelectorAll("[data-install]"); };

    function setInstallVisible(on) {
        var b = installButtons();
        for (var i = 0; i < b.length; i++) b[i].hidden = !on;
    }

    function setupInstall() {
        window.addEventListener("beforeinstallprompt", function (e) {
            e.preventDefault();
            deferredInstall = e;
            setInstallVisible(true);
        });
        window.addEventListener("appinstalled", function () {
            deferredInstall = null;
            setInstallVisible(false);
        });
        var b = installButtons();
        for (var i = 0; i < b.length; i++) {
            b[i].addEventListener("click", function () {
                if (!deferredInstall) return;
                deferredInstall.prompt();
                deferredInstall.userChoice.then(function () { deferredInstall = null; setInstallVisible(false); });
            });
        }
        // iPhone y iPad no avisan: se instala desde "Compartir > Añadir a pantalla de inicio".
        var ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
        var standalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone;
        var hint = document.querySelector("[data-ios-hint]");
        if (hint && ios && !standalone) hint.hidden = false;
    }

    function registerWorker() {
        if (!("serviceWorker" in navigator) || location.protocol.indexOf("http") !== 0) return;
        window.addEventListener("load", function () {
            navigator.serviceWorker.register("sw.js").catch(function () { /* la app funciona igual sin conexión guardada */ });
        });
    }

    setupInstall();
    registerWorker();
})();
