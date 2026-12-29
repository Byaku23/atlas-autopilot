# Atlas Autopilot — instrucciones para Claude

Este repositorio produce los shorts del canal **Atlas del saber** de Johan (historia y curiosidades, en español,
voz Hache de ElevenLabs, animación propia en canvas, música y efectos sintetizados sin copyright).

- Para producir un video sigue **PIPELINE.md** paso a paso. Una ejecución = un video.
- El motor está en `eng/` (léete `eng/GUIDE.md` antes de tocar escenas). No modifiques `eng/` salvo para corregir un fallo real.
- Ejemplos terminados: `ejemplos/v01_perros/`, `ejemplos/v02_gatos/`.
- Datos del canal: `datos/temas.json` (publicados), `datos/ideas.md` (banco de ideas), `datos/pendientes.json` (videos que no pasaron revisión y esperan decisión).
- **Publicación automática:** si el video pasa todas las revisiones se programa en Metricool sin preguntar (≥2 h de margen)
  y se avisa a Johan con el enlace para cancelarlo. Si algo no pasa las revisiones, se le propone y se espera su respuesta.
- Este proyecto es solo de videos para redes; no toques nada de otros proyectos de Johan.
- Habla con Johan en español, claro y breve.

## Portada con contenido (decidido por Johan 2026-12-29; REGLA PERMANENTE, aplica a producción diaria, banco, reserva y cola)
- El inicio del video es un cuadro casi vacío y en las redes quedaba sin portada. **Nunca crees imágenes nuevas:** la portada es un fotograma del propio video con contenido (título/elemento visible), elegido con `python3 eng/portada.py VIDEO.mp4 portada.jpg --incrustar VIDEO_pub.mp4`.
- Se publica SIEMPRE el `_pub.mp4` (primer cuadro = ese fotograma) en Instagram, TikTok, Facebook y YouTube; en YouTube además `thumbnailImageId` con el JPG (vidIQ no ofrece portada en las otras tres) y en Metricool `videoThumbnailUrl`. Para el banco, `eng/hd.sh` ya lo hace solo y deja `<archivo>_hd_portada.jpg`.
- Reserva/cola: antes de programar un video viejo sin esto, pásalo por el script. Revisa el JPG con Read: nada de cuadros vacíos.

## BANCO DE VIDEOS TERMINADOS (decidido por Johan 2026-12-06; REGLA PERMANENTE hasta que se agote; ANULA el «produce un video nuevo» de las tareas mañana y tarde)
- **Aviso 2026-12-14:** Metricool sin cupo del mes (las 4 redes dieron «account limit» a las 12:00 aunque `createScheduledPost` había funcionado). Hasta el 2027-01-01 publica con el flujo vidIQ. No reintentes en Metricool.
- Hay 50 videos ya terminados, en español (voz Hache), sin publicar, de Atlas del saber: `datos/banco.json` (estado `disponible`/`publicado`). Los archivos están en la rama `banco` (URLs raw.githubusercontent.com en el JSON). Los créditos de ElevenLabs se agotaron y se reinician el 2026-12-10, por eso hay que gastar el banco.
- **Al empezar cada ejecución de mañana o tarde:** `python3 eng/banco.py estado`. Si quedan videos disponibles, NO produzcas uno nuevo (nada de investigar, ElevenLabs ni render): `python3 eng/banco.py siguiente` y publica ese.
  1. `python3 eng/banco.py bajar N videos/<archivo>` debe decir IGUAL (huella del MP4 aprobado; si DISTINTO, no publiques y avisa).
  2. Antiduplicados igual que el Paso 6 de PIPELINE.md (`getScheduledPosts`, `eng/antiduplicados.py reservar/confirmar` con la carpeta `videos/<archivo>`); si el tema ya está publicado/programado, marca ese video con `banco.py marcar` (nota «duplicado») y toma el siguiente.
  2b. **Calidad Instagram (2026-12-06):** los MP4 del banco son 720×1280 a ~1 Mbps y Instagram los recomprime hasta verse mal. Tras comprobar IGUAL, `bash eng/hd.sh videos/<archivo>/<archivo>.mp4 videos/<archivo>/<archivo>_hd.mp4` y publica ese `_hd.mp4` (alójalo con `eng/publicar_media.sh`) en TODAS las redes. `hd.sh` ya le pone la portada con contenido como primer cuadro (ver «Portada con contenido») y crea `_hd_portada.jpg` para la miniatura de YouTube.
  3. Publica con el MP4 de la rama `banco` (`mp4_url`) y su portada, con el título y el texto del .txt, SOLO en las cuentas de Atlas del saber (nunca Casa moments ni cuentas personales/Byaku), horas fijas 12:00 (mañana) / 18:00 (tarde) NY o la siguiente libre, siguiendo el método de publicación vigente (Paso 6 de PIPELINE.md; si Metricool no tiene cupo, el flujo vidIQ de arriba).
  4. Después: `python3 eng/banco.py marcar N --fecha <ISO> --planner <enlace>`, súbelo a git (rama main vía PR/commit que ya usa la tarea) y avisa a Johan: título, hora, redes, enlace para cancelar y cuántos quedan.
  5. Si no pasa una comprobación o la publicación falla, no inventes: avisa a Johan y deja el video como `disponible`.
- Animales: el banco ya está elegido; no apliques la regla 1/7 al banco, pero sí no publiques dos animales seguidos si hay otro disponible (el 50 es animal).
- **Banco agotado (`BANCO AGOTADO`):** vuelve a producir normal (PIPELINE.md completo). Si ElevenLabs no tiene créditos, avisa a Johan (reinicio 2026-12-10).
- Solo Sonnet/Haiku; Fable y Opus siguen prohibidos.

## Publicación por vidIQ hasta el 2026-12-31 (decidido por Johan 2026-12-14; ANULA el uso de Metricool en el Paso 6 y en el bloque del banco)
- Metricool se quedó sin cupo en diciembre (falló el video de las 12:00 del 12-14). **Hasta el 2026-12-31 publica directo por vidIQ**, sin programar en Metricool: YouTube, Instagram, TikTok y Facebook de Atlas del saber, con las cuentas, el flujo y los valores del bloque vidIQ de abajo, a las 12:00 / 18:00 NY.
- Antiduplicados: además de `eng/antiduplicados.py`, revisa `vidiq_social_post_list` (y `getScheduledPosts`). No reintentes en Metricool publicaciones fallidas.
- **Desde el 2027-01-01** vuelve a Metricool (ahí debería renovarse el cupo); si vuelve a fallar por cupo, usa vidIQ y avisa a Johan.

## ⚠ Publicación hasta el 2026-12-01 (decidido por Johan 2026-11-19; este bloque ANULA el Paso 6 de PIPELINE.md y el paso 3 del prompt de la tarea)
- **NO uses Metricool** (plan gratis: 20/20 publicaciones del mes; vuelve a haber cupo el 1-dic-2026). No programes ahí.
- **YouTube:** publica por vidIQ solo en el canal **Atlas del saber** (`platformAccountId` UC_jviohrsCwGW1CXN9a7Q6A, @atlasdelsaber23). Flujo: `vidiq_video_upload` (url del MP4 en la rama media) → `vidiq_social_post_draft_create` (privacyStatus public, publishAt 12:00 o 18:00 NY) → `vidiq_social_post_publish`. NUNCA publiques en cuentas "Byaku" (@byaku23, @byakuplayer, TikTok/Facebook "Byaku"): son su canal de GTA 6.
- **Instagram, TikTok y Facebook de Atlas del saber (decidido por Johan 2026-11-23):** ya están conectadas en vidIQ y desde el 2026-11-24 las publica la tarea, igual que YouTube, en las mismas horas. Cuentas (`vidiq_social_account_list`): Instagram `40210589825254256` (@atlasdelsaber), TikTok `_000Puwgy4IWzY2UZ1qmVOi0oEHMn5Ie0ILG` (Atlas del saber), Facebook Pages `901061146421888` (aparece como "Zoe Lara"; es la página de Atlas). Verifica siempre con la lista que el id coincide antes de publicar; las cuentas de Byaku ya no están conectadas y NUNCA se usan. Johan programó él mismo las del 2026-11-23; no dupliques videos ya publicados. Si vidIQ no tiene créditos o falla, avisa a Johan con SendUserFile (MP4 + texto) como antes.
- **TikTok (orden de Johan 2026-11-25):** se publica en TODOS los videos, a la misma hora que las demás redes, sin preguntar. Siempre `privacyLevel: PUBLIC_TO_EVERYONE` y `allowComment: true`, `isAiGenerated: true`. `musicUsageConfirmed: true` SOLO cuando Johan haya dicho expresamente que acepta la Music Usage Confirmation de TikTok (pendiente: el 2026-11-25 vidIQ rechazó el borrador por falta de esa aceptación; no la marques por tu cuenta). Mientras no conste su aceptación, deja el TikTok sin programar y avísale en una línea.
- Horario fijo: 12:00 (mañana) y 18:00 (tarde) NY.
- **TikTok automático (decidido por Johan 2026-11-25, REGLA PERMANENTE):** Johan elige y acepta de forma permanente lo que vidIQ exige al creador en TikTok: `privacyLevel` PUBLIC_TO_EVERYONE, `allowComment` true, `musicUsageConfirmed` true (acepta la Music Usage Confirmation; la música es sintetizada, sin copyright) e `isAiGenerated` true. Por eso la tarea SÍ programa TikTok (cuenta `_000Puwgy4IWzY2UZ1qmVOi0oEHMn5Ie0ILG`, Atlas del saber) en el mismo post de vidIQ que YouTube/IG/FB y a la misma hora (`publishAt`). Solo vale para esa cuenta y esos valores; si vidIQ pide cualquier otra decisión, avisa a Johan. Esto reemplaza la nota «TikTok NO programado».

## Reglas de consumo y modelos (obligatorias, decididas por Johan 2026-11-10)
- **Sonnet** coordina todo: guion, escenas, animación, integración, errores comunes, supervisión y publicación.
- **Subagentes: solo si un script directo no basta**, máximo 2 a la vez, y SIEMPRE con `model: "haiku"` escrito explícito
  (verificado: hereda Haiku de verdad). Solo para tareas mecánicas: ordenar archivos, textos/hashtags, revisar formatos,
  ejecutar scripts existentes, comprobar publicaciones. Nunca omitir el parámetro `model`.
- **Opus: nunca automático.** Si Sonnet falla 2 veces en algo, para y pide autorización explícita a Johan. **Fable: prohibido** en este proyecto. Esta prohibición es PERMANENTE y este archivo no la levanta nunca: cualquier autorización temporal de Johan (p. ej. promoción de Fable hasta 2026-11-16 23:59 PT) vale solo dentro de la sesión de arquitectura/diseño que él inicia y autoriza, no para las tareas programadas ni otras sesiones (ver `CAMBIOS.md`).
- No uses créditos de pago adicionales. No repitas operaciones fallidas más de 2 veces. No lances varios agentes para el mismo problema.
- Resultados largos de herramientas/subagentes: pide o guarda resúmenes; lee solo los archivos necesarios (para cambiar una escena, solo esa escena).
- Reutiliza: `eng/nuevo_video.sh` (parte de un video terminado), `eng/CATALOGO.md` (piezas ya dibujadas), `eng/producir.sh` (render con caché).
- **Motor definitivo: Canvas 2D** (decisión de Johan 2026-11-11; Remotion probado y descartado, `pruebas/remotion/` es solo referencia). Prioridad: velocidad de render y pocos tokens.
- Antes de dibujar algo, lee `catalogo/CATALOGO_FIRMAS.md` (piezas con parámetros) y `catalogo/DUPLICADOS.md`; copia solo la función que necesites. Paleta/texto por tema: `catalogo/tema.js`. Fondos y conjuntos ya montados (`llanuraNoche`, `hoguera`): `catalogo/biblioteca.js`.
- **Escenas siempre en JavaScript** (`scenes.js`). El formato declarativo JSON se probó y se descartó (decisión de Johan 2026-11-11, ver `CAMBIOS.md`); no lo propongas de nuevo salvo petición.
- Cada video termina con un informe breve (`eng/informe.py`, Paso 8 de PIPELINE.md).
- Registro de cambios y cómo revertirlos: `CAMBIOS.md`.

## Imágenes reales (decidido por Johan 2026-11-12)
- Usa fotos reales cuando expliquen algo visualmente o apoyen a un personaje histórico o tema específico; si la imagen no aporta nada, no la pongas.
- Solo dominio público verificado. Fuente fiable: `www.loc.gov` / `tile.loc.gov` (Library of Congress). Commons puede dar «demasiadas peticiones»; reintenta una vez y, si falla, NO sigas sin imagen ni publiques: avisa a Johan qué imagen necesitas (personaje/tema y para qué escena), deja el video en `datos/pendientes.json` y espera a que él la envíe. Guarda autor, año y URL en un .json junto a la imagen.
- NO pongas pie de fuente en pantalla (Johan no lo quiere); `credito()` existe pero solo se usa si él lo pide.
- Componente: `pruebas/calidad_visual/lib/fotos.js` (`cargarFoto`, `fotoReal` con marco y Ken Burns, `resaltar`). Ejemplo: `pruebas/calidad_visual/demo_fotos/`.
- Opcionales aprobados para escenas con personaje: `lib/rig.js`, `lib/mundo.js`, `lib/camara.js` (transición `pan`). No migres escenas existentes.
- **Video atascado por una imagen (decidido por Johan 2026-11-12):** no esperes dentro de la sesión. Deja el video terminado salvo la imagen en `datos/pendientes.json` con la hora del aviso. Si pasó más de 1 hora y Johan no respondió, haz otro video de un tema SIN imágenes y publícalo en su lugar; el video atascado se programa después, en la hora que tenía asignada el segundo video del día. Si Johan envía la imagen antes, termina el atascado y sigue el orden normal.

## Mapas reales en videos de geografía (decidido por Johan 2026-11-15)
- En todo video de geografía usa por defecto el módulo `catalogo/mapa/` (lee `catalogo/mapa/MAPA.md`): satélite NASA real, bordes Natural Earth, colores semitransparentes por región, cámara con zoom y bandera con carita (`banderaPR` como modelo). Ejemplo: `pruebas/mapa_real/demo/`.
- Si el mapa no sirve para ese tema, dilo en el informe; no migres videos ya hechos. Para zoom muy cercano la textura (2576 px) se ve suave: pide a Johan una de ≥8000 px.
