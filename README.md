# DAVID LAB

Plataforma educativa de diez misiones independientes para introducir ciencia e ingeniería mediante preguntas, modelos, observación, registro y diseño.

## Las diez etapas
1. `01-observacion.html` — observar, preguntar y medir.
2. `02-fuerzas-palancas.html` — fuerzas y palancas.
3. `03-engranajes.html` — transmisión con engranajes.
4. `04-movimiento-friccion.html` — movimiento y fricción.
5. `05-hidraulica.html` — presión y sistemas hidráulicos.
6. `06-electricidad.html` — circuitos de bajo voltaje.
7. `07-magnetismo.html` — fuerzas magnéticas.
8. `08-luz-sombras.html` — luz, sombras y vibraciones.
9. `09-sistema-solar.html` — Tierra, Luna y Sol.
10. `10-invento-final.html` — diseño, prueba e iteración.

Cada misión es un HTML independiente con estética propia, actividad, bitácora local y apartado de evidencia al pie. `index.html` es el mapa.

## Ejecutar
Abre `index.html` o publica con GitHub Pages: Settings → Pages → Deploy from a branch → main → /(root).

## Instalar como app
DAVID LAB es una app web instalable (PWA): `manifest.webmanifest`, `sw.js` e iconos en `assets/icons/`.
- Android y computadora (Chrome o Edge): botón **Instalar app** en el portal, o el icono de instalar en la barra de direcciones.
- iPhone y iPad (Safari): Compartir → **Añadir a pantalla de inicio**.
- Funciona sin conexión después de la primera visita. Las bitácoras siguen en `localStorage`, en ese dispositivo.
- Requiere HTTPS (GitHub Pages lo cumple) y no funciona abriendo los archivos con `file://`. Para probar en local: `python3 -m http.server` y abrir `http://localhost:8000`.
- Si agregas o quitas páginas, actualiza la lista `BASE` de `sw.js` y sube `VERSION`. Las tipografías vienen de Google Fonts: sin conexión se usan tipografías del sistema.

## Evidencia pedagógica
Las páginas combinan preguntas, predicciones, modelos, investigación, análisis de resultados, explicaciones propias, recuperación activa y repasos espaciados. No se afirma que una sola técnica sea la mejor para todos los niños y objetivos; se explican los alcances y límites de la evidencia.
- National Research Council (2012), *A Framework for K-12 Science Education*: https://doi.org/10.17226/13165
- National Academies (2018), *How People Learn II*, capítulo 5: https://www.nationalacademies.org/read/24783/chapter/7
- Donoghue & Hattie (2021), *A Meta-Analysis of Ten Learning Techniques* (242 estudios; 169,179 participantes; limitaciones según tipo de resultado): https://doi.org/10.3389/feduc.2021.581216

## Fuentes de ciencia para actividades
- NASA Space Place: https://spaceplace.nasa.gov/
- PhET Interactive Simulations: https://phet.colorado.edu/
- Exploratorium Science Snacks: https://www.exploratorium.edu/snacks
- National Academies, diseño de ingeniería: https://www.nationalacademies.org/read/13165/chapter/12

## Seguridad y privacidad
Todas las actividades físicas requieren supervisión adulta. No conectar nada a corriente doméstica; el circuito eléctrico se limita a un kit educativo de pilas de bajo voltaje. La bitácora usa `localStorage`: las notas se guardan en ese navegador y dispositivo, no se envían a un servidor.
