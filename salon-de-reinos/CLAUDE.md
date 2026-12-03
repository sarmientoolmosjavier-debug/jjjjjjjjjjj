# Salón de Reinos 3D

Trabajo de Historia (entrega: 12 de febrero de 2027). Es una reconstrucción 3D navegable del Salón de Reinos del Palacio del Buen Retiro (Madrid, 1630-1635), con fichas de arte de cada obra, un holograma de Felipe IV que presenta la sala y una guía web pública enlazada.

## Cómo se genera

```
python build.py
```

Genera `dist/salon-3d.html` (el modelo 3D) y `dist/index.html` (la guía web). Son dos HTML autónomos que se enlazan entre sí con rutas relativas. **No edites `dist/` a mano**: edita `src/` o `web/` y vuelve a generar.

Para probar en local: `python -m http.server` dentro de `dist/` y abrir http://localhost:8000/salon-3d.html. Hace falta conexión, porque Three.js se carga desde cdnjs.

Para publicar: subir la carpeta `dist/` a Netlify (por ejemplo, `npx netlify-cli deploy --dir=dist --prod`, o arrastrarla a app.netlify.com/drop).

## Estructura

- `src/head.html`: DOCTYPE, CSS (paleta oscura de museo, `--gold #d6b064`, fuentes Cinzel y Source Sans 3) y todo el marcado de la interfaz:
  - `#load` con el botón «Entrar al salón»
  - `#card`, la ficha que aparece al tocar una obra
  - `#sheet`, la ficha completa
  - `#viewer`, `#list`
  - `#subs`, los subtítulos del holograma
  - `#joy`, el joystick
  - la barra inferior
- `src/data.js`: **contenido**.
  - `works[]` tiene 27 obras: 5 retratos ecuestres, 12 batallas y 10 Hércules. Cada una lleva `id`, `k` (tipo), `wall` (E/W/N/S), `slot` o `win` (posición), `d` (medidas reales en cm), `t`, `a`, `f`, `lead` y `s` (secciones `[título, texto]`).
  - `INTRO`, `MESAS`, `BALCON`, `VAULT` y `OUTRO` son las fichas de los lugares.
  - `DL` contiene los enlaces a la obra original en Wikimedia Commons o el Prado.
- `src/heraldry.js`: los 24 escudos de los reinos dibujados en canvas (`ESCUDOS`, `drawShield(id,size)`).
- `src/engine.js`:
  - Escena Three.js r128. Sala de 34,6 × 10 × 8 m, 20 ventanas, bóveda, balcón de hierro, suelo de ochavos, y 12 consolas de jaspe con 12 leones de plata.
  - Texturas generadas en canvas, luces y polvo en suspensión.
- `src/paint.js`: evocaciones pintadas en canvas de cada cuadro, marcos y cartelas; `build()` coloca las obras.
- `src/holo.js`: holograma de Felipe IV.
  - Es un billboard con la figura dibujada en canvas a partir del retrato de pie de Velázquez, con un shader de líneas de barrido, parpadeo y glitch.
  - Va sobre un proyector dorado. `holoTick()` se llama en el bucle.
- `src/voice.js`: los 8 audios de la narración en base64. **Se regenera solo** a partir de `audio/linea-1.mp3` … `linea-8.mp3`. Para cambiar la voz, sustituye esos mp3 y vuelve a generar.
- `src/ui.js`:
  - Cámara, vuelo entre obras y recorrido (`stops`, `toStop(k, card)`). La ficha solo aparece al tocar.
  - Gestos y joystick.
  - Visor a pantalla completa e imágenes reales subidas por el usuario (IndexedDB).
  - Narración: `LINES`, `playIntro()`, `endIntro()`. Usa el audio y, si falla, `speechSynthesis`.
  - Enlaces profundos por hash: `salon-3d.html#breda`.
- `web/template.html`: la guía web (plano interactivo, todas las fichas, los 24 escudos con su blasón y las fuentes). `build.py` sustituye `__DATA__`, `__HERALDRY__` y `__MODEL__`.

## Criterios del contenido

- Las fichas hablan del **arte**: qué se ve, composición, color y técnica, el pintor y la historia. No hay secciones de «clave para tu trabajo».
- Los datos siguen al Museo del Prado. El orden de las batallas sigue a José Álvarez Lopera. La bibliografía base es Brown y Elliott, «Un palacio para el rey».
- No hay que afirmar detalles visuales sin comprobarlos. Por ejemplo, el color y la postura de los caballos de Felipe III y de Margarita de Austria están sin confirmar y se han dejado sin precisar.
- Todo el texto va en español.

## Pendiente o posibles mejoras

1. **Imágenes reales de los cuadros dentro de la página.** Ahora los lienzos son evocaciones pintadas en canvas, y el usuario puede subir la imagen real a mano (se guarda solo en su navegador). La idea:
   - Descargar las imágenes de dominio público de Wikimedia Commons (enlaces en `DL`, en `src/data.js`).
   - Reducirlas a unos 1600 px de ancho como máximo, en JPEG o WebP.
   - Guardarlas en `dist/img/<id>.jpg` y hacer que `paint.js` las use como textura si existen, con la evocación como alternativa.
   - El Hércules y las batallas también están en Commons.
2. Publicar `dist/` en Netlify.
3. Probar en móvil real: rendimiento, voz y gestos.
