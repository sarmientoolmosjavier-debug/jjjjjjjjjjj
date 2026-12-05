# Salón de Reinos 3D

Trabajo de Historia (entrega: 12 de febrero de 2027). Lo evalúa el profesor solo, abriendo la web; el tema es exclusivamente el Salón de Reinos del Palacio del Buen Retiro (Madrid, 1630-1635). El objetivo es que sea lo mejor posible: riguroso, espectacular y sin fallos.

## Cómo se genera

```
python3 build.py
```

Genera `dist/salon-3d.html` (modelo 3D) y `dist/index.html` (guía web), enlazados entre sí con rutas relativas, y copia `img/` a `dist/img/`. **No edites `dist/` a mano**: edita `src/`, `web/` o `img/` y vuelve a generar.

Probar en local: `cd dist && python3 -m http.server 8000` y abrir http://localhost:8000/salon-3d.html (hace falta internet para cargar Three.js desde cdnjs). Las imágenes de `img/` solo cargan servidas por http, no abriendo el archivo con doble clic.

Publicar: `npx netlify-cli deploy --dir=dist --prod`, o arrastrar `dist/` a app.netlify.com/drop.

## Qué tiene ya

- **Sala 3D** de 34,6 × 10 × 8 m con medidas y disposición según el Museo del Prado: 20 ventanas, bóveda con los 24 escudos, balcón de hierro, suelo de ochavos, 12 consolas de jaspe con 12 leones de plata, 12 batallas (orden de Álvarez Lopera), 10 Hércules de Zurbarán y 5 retratos ecuestres.
- **Holograma de Felipe IV** que recibe al visitante con voz (audios en `audio/`) y subtítulos. Botón «Entrar al salón» en la pantalla de carga.
- **Fichas** que solo aparecen al tocar una obra; textos largos centrados en el arte (qué se ve, composición, color y técnica, pintor, historia). Ficha completa, visor en grande y enlaces a la guía web.
- **Lupa del experto**: en Las lanzas, Felipe IV, Baltasar Carlos, Bahía y Cádiz, puntos numerados sobre el cuadro con explicación; el visor se acerca a cada detalle.
- **Entrar en el cuadro**: vista a pantalla completa con capas de profundidad (paralaje con ratón o giroscopio) que recorre sola los detalles.
- **Máquina del tiempo** (botón «Épocas»): 1635 (sala original), 1638 (noche de ceremonia con velas, estrado, dosel, trono y la corte en hologramas), 1808 (ocupación francesa: lienzos apilados, vivac con hoguera, ventanas tapiadas, grietas, escombros, bruma), 1841 (Museo del Ejército: cañones, banderas, armaduras, uniformes, vitrinas, alfombra con cordones, lámparas) y Hoy (obras del Prado: andamios, excavación arqueológica, plataforma elevadora, cartel). Cada época tiene texto y números dorados tocables con detalles.
- **Guía web** (`web/template.html`): plano interactivo, todas las fichas, los 24 escudos con su blasón, fuentes y bibliografía.

## Estructura de `src/`

- `head.html`: CSS y todo el marcado de la interfaz (carga, ficha `#card`, ficha completa `#sheet`, visor `#viewer` con lupa `#vdet`, vista «dentro del cuadro» `#inside`, subtítulos `#subs`, panel de épocas `#epo`, barra inferior).
- `data.js`: contenido. `works[]` (27 obras: `id`, `k`, `wall`, `slot`/`win`, `d` en cm, textos `s`), `INTRO`, `MESAS`, `BALCON`, `VAULT`, `OUTRO`, `DETAILS` (lupa: `[x, y, título, texto]`, x e y de 0 a 1 sobre el lienzo) y `DL` (enlaces a la obra original).
- `heraldry.js`: los 24 escudos dibujados en canvas y `ESC_FOTO`/`photoShield()`: los 12 que se ven en las fotos de la bóveda se cargan de `img/escudos/<id>.jpg` (recortes rectificados de fotos de Luis García «Zaqarbal», Commons, CC BY-SA 4.0); el dibujo queda como respaldo. `img/boveda/panel.jpg` es el panel central del techo, de la misma fuente.
- `mapdata.js` y `map.js`: mapa de 1635 (Natural Earth) que se proyecta en el techo desde las fichas.
- `engine.js`: escena Three.js r128 (sala, luces, texturas).
- `paint.js`: evocaciones pintadas en canvas de cada cuadro y `build()`, que coloca las obras.
- `holo.js`: holograma de Felipe IV (dibujo en canvas + shader).
- `epochs.js`: máquina del tiempo. `EPOCHS` (textos), `EINFO` (detalles con número), `buildEpochs()`, `buildEpochs2()`, `buildCeremony()` y `applyEra(n)`. Índices internos: 0 = 1635, 1 = 1808, 2 = 1841, 3 = hoy, 4 = 1638.
- `voice.js`: se regenera solo a partir de `audio/linea-1.mp3` … `linea-8.mp3`.
- `ui.js`: cámara, recorrido, gestos, fichas, visor y lupa, «entrar en el cuadro», narración, épocas, imágenes subidas por el usuario (IndexedDB) y `loadBundled()`, que carga `img/<id>.jpg` si existe.

## Pendiente, por orden de prioridad

1. **Imágenes reales de los cuadros (lo más importante).** Descargar de Wikimedia Commons (dominio público) las 26 obras conservadas y guardarlas como `img/<id>.jpg`, unos 1600 px de ancho y JPEG de buena calidad. Los ids son: felipe4 isabel baltasar felipe3 margarita rheinfelden brisach constanza puertorico sancristobal bahia genova fleurus juliers breda cadiz h1 h2 h3 h4 h5 h6 h7 h8 h9 h10 (la correspondencia de cada Hércules está en `works[]`). `sanmartin` está perdido: no lleva imagen. Comprobar que cada imagen es de verdad su cuadro (título, pintor y medidas de la ficha). No hace falta tocar código: `loadBundled()` ya las aplica.
2. **Revisar la lupa con las imágenes reales**: ajustar las coordenadas de `DETAILS` para que cada punto caiga exactamente en su detalle (la llave de Breda, el papel en blanco de Felipe IV, el tapiz de Bahía…). Añadir más cuadros a `DETAILS` si se puede comprobar bien.
3. **«Entrar en el cuadro» con la imagen original a mayor resolución** en lugar de la textura de 1024 px.
4. Generar, servir en local, revisar la consola y probarlo todo: carga, holograma con voz, fichas, lupa, entrar en el cuadro, las cinco épocas y los números dorados, y los enlaces con la guía. Probar también con ancho de móvil.
5. Publicar `dist/` en Netlify y dar el enlace.
6. Ideas siguientes, si da tiempo: un holograma de Velázquez que explique Las lanzas en primera persona, con otra voz; un mapa del mundo de 1635 proyectado en el suelo al tocar un escudo o una batalla; música de Juan Hidalgo (compositor de Felipe IV) reconstruida a partir de partituras de dominio público.

## Criterios

- Todo en español. Fichas centradas en el arte, sin secciones del tipo «clave para tu trabajo».
- Rigor: datos según el Museo del Prado y la bibliografía (Brown y Elliott, «Un palacio para el rey»; Álvarez Lopera para el orden de las batallas). Distinguir siempre lo documentado de lo recreado (la ceremonia de 1638 y los detalles de las épocas están marcados como recreación).
- No afirmar detalles visuales sin comprobarlos (por ejemplo, el color y la postura de los caballos de Felipe III y Margarita están sin confirmar).
- No cambiar el diseño de la sala, el holograma ni los textos salvo para corregir errores o con permiso.
