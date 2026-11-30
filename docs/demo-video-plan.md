<!-- docs/demo-video-plan.md: línea editorial y guion toma por toma del video demo de Paygenti (< 2:00),
     con el análisis de los videos de referencia, qué tomas ya existen en el material grabado y cuáles faltan,
     y 5 ideas para hacer más interactiva web/landing.html. No es docs/submission.md (texto de Devpost y guion
     largo < 3 min en inglés) ni docs/landing.md (archivos, videos y despliegue de la landing). -->

# Video demo de Paygenti: línea editorial y guion

Estado: plan (2026-11-12). No se gastaron créditos de ElevenLabs ni APIs pagas. Análisis hecho con
ffprobe/ffmpeg (hojas de contacto y cortes con `select='gt(scene,0.3)'`); los archivos temporales
están en `%TEMP%\paygenti-video-study`, fuera del repo.

## 1. Referencias: qué hace bien cada una

| Referencia | Duración / cortes | Qué hace bien |
| --- | --- | --- |
| `orshot-reference.mp4` | 36 s, 14 cortes (~2,5 s) | Tarjeta blanca con una frase y **una palabra en color** ("First, connect your *Buffer*") → clip de pantalla con cursor. Tutorial claro, sin ruido. |
| `cyclon-reference.mp4` | 84 s, 10 cortes (~8 s) | Fundadores a cámara sobre negro, citas con corchetes al lado y mockups de teléfono sobre degradado claro. Persona + producto. |
| `heyclicky-reference.mp4` | 60 s, 30 cortes (~2 s) | Vlog de equipo con subtítulos quemados palabra a palabra. Auténtico y rápido, pero el producto casi no se ve. |
| `reference_video.mp4` | 51 s vertical (TikTok) | Collage de stickers, una palabra por golpe, capturas "clavadas" con chinchetas. Nativo de redes; demasiado juguetón para jurados. |
| `knowni-stellar-pitch.mp4` / `knowni-stellar.mp4` | 85 s, 4 cortes duros + transiciones suaves | Arco problema → idea → prueba → visión; subtítulo abajo con **una palabra resaltada**; etiquetas de honestidad ("App real · iPhone · Stellar testnet", "no fingimos lo que no probamos"). |
| `knowni-demo.mp4` (+ `timeline.json`) | 96 s, sin cortes duros | Golpes de ~5 s: teléfono a la izquierda, título grande a la derecha, una frase de voz en off en español por golpe. |
| queue_doctor `video2/3-day01` | 6 s y 4 s, vertical | Fundador a cámara, una toma, selfie. Cercano. (`day1-queue-doctor.mp4` es solo audio, 31 s.) |
| `demo-video/paygenti-demo.mp4` (propio) | 30 s vertical, 6 cortes | Ya cuenta el flujo completo con stickers; falla en ritmo (stickers tapan la caja), muestra la IP local y no tiene problema ni cierre. |

**Seguir: `knowni-stellar-pitch` como estructura y voz, con la gramática de tarjetas de Orshot.**
Por qué: es del mismo autor (consistencia), ya resolvió el arco problema→prueba en < 90 s y su
regla de honestidad ("etiqueta lo real, no prometas lo no probado") es justo lo que Paygenti necesita
con el NFC sin probar. Pero sus escenas cinematográficas cuestan créditos de IA; en su lugar usamos las
tarjetas de Orshot (gratis, legibles) entre tomas reales de la caja, que son el activo más fuerte.

## 2. Línea editorial

- **Tono:** cálido, directo, de mercado. Frases cortas que diría Rosa. Nada de jerga ("LLM", "MCP")
  en pantalla; lo técnico va en una sola línea de prueba ("Sandbox real de PayPal").
- **Color (tokens de `web/src/styles.css`):** fondo crema `--background` (≈ `#f8f3e6`), texto café
  oscuro `--foreground` (≈ `#2b1a1a`), acento vino `--action` (≈ `#8a1c3a`) para la palabra clave,
  azul PayPal `--paypal` solo cuando aparece PayPal, verde azulado `--success` solo para "¡Pagado!".
- **Tipografía:** Bricolage Grotesque 800 para tarjetas y títulos; Inter 500 para subtítulos. Igual
  que la landing.
- **Subtítulos:** abajo, centrados, Inter 500 ~44 px sobre 1080p, máximo 2 líneas y 42 caracteres por
  línea, caja crema al 90 % con radio 16 px; la palabra clave en vino. Etiquetas de honestidad arriba
  a la izquierda en Inter 14–18 px: "Grabación real · sandbox de PayPal".
- **Formato:** 16:9 1920×1080 (Devpost, YouTube y el hueco `#demo` de la landing). El material vertical
  va dentro de un marco de teléfono/caja sobre fondo crema, con el título al lado (patrón knowni-demo).
- **Voz y música:** **voz en off en español con subtítulos en inglés quemados.** El usuario final y la
  caja hablan español ("Cóbrame cuarenta pesos", "¡Pagado!"); los jurados leen inglés. Voz: grabada por
  ti con el teléfono en un cuarto con ropa/cobijas (cero créditos). Música: pista libre de YouTube Audio
  Library, acústica/cumbia suave, a −20 dB bajo la voz.

**5 reglas**

1. Solo se muestra lo que funciona hoy. Lo recreado lleva la etiqueta "Recreación"; NFC solo como
   "Próximamente".
2. Una idea por toma, una frase por tarjeta (≤ 7 palabras), una palabra en color.
3. El "¡Pagado!" de la caja es el clímax: se oye el sonido real y la música se calla 2 s.
4. Ningún dato privado: recortar la barra con la IP local, difuminar la tarjeta de prueba, ocultar
   notificaciones y el centro de control.
5. Ritmo de 3–6 s por toma; ninguna toma muerta de más de 2 s (acelerar 2× las esperas).

## 3. Guion toma por toma (1:52)

Leyenda de fuente: **A** = Drive `1h6NSfp1wQMMC_NGHcZoHUuDfuc4kqHnO` (caja en mano, 12,6 s, vertical);
**B** = Drive `1JOhc1H6m4VmgsExHSj-y96xk2sWo0AVo` (caja en la mesa con QR → PAGADO, 58 s, vertical);
**D** = `demo-video/paygenti-demo.mp4` (30 s, vertical, ya editado; tiempos ±0,5 s);
**M** = `web/public/media/`. Ambos .mov vienen con rotación −90° (ffmpeg la aplica solo).

| # | Tiempo | Visual | Texto en pantalla (EN subtítulo) | Voz en off (ES) | Fuente |
| --- | --- | --- | --- | --- | --- |
| 1 | 0:00–0:06 | Rosa en su puesto | "Recreación" (etiqueta) · *Rosa sells tamales. Almost all in cash.* | "Rosa vende tamales. Casi todo, en efectivo." | **Existe:** `M/hero-person.mp4` 0–6 s (IA, etiquetar) |
| 2 | 0:06–0:14 | Manos contando billetes y monedas; sin cambio | *No change. No record. No terminal.* | "Sin cambio, sin registro. Y una terminal o un QR del banco pide trámites que ella no tiene tiempo de hacer." | **Grabar** (G1) |
| 3 | 0:14–0:17 | Tarjeta crema | "¿Y si cobrar fuera tan fácil como **decirlo**?" | — (música) | **Crear** en editor |
| 4 | 0:17–0:21 | Caja en la mano, cara dormida | "**Paygenti** · la caja que cobra por voz" | "Esto es Paygenti." | **Existe:** A 0,0–1,5 s (+ D 0–3 s como alternativa) |
| 5 | 0:21–0:28 | Cara "Te escucho…" mientras habla | *"Charge me forty pesos"* | (audio real de la toma, sin voz en off) | **Existe:** A 1,5–5,0 s (habla en 2,2–4,2 s) |
| 6 | 0:28–0:33 | Cara pensando "…" + chips animados "40" y "MXN" | *It understands the amount **and the currency**.* | "Entiende el monto y la moneda." | **Existe:** A 5,0–8,8 s (acelerar a 2×) + chips en editor |
| 7 | 0:33–0:39 | QR "40 MXN · Escanea para pagar" en la pantalla de la caja | *The QR appears on the box.* | "El QR aparece en la misma caja." | **Existe:** A 9,0–12,6 s |
| 8 | 0:39–0:44 | El cliente apunta la cámara del teléfono al QR | *The customer scans with their own phone.* | "El cliente escanea con su teléfono." | **Existe:** D ≈11,7–13,0 s (cortar antes del centro de control ≈13,4 s) |
| 9 | 0:44–0:52 | Checkout: "Rosa — Tamales y atole · $40.00 MXN · Pay with PayPal" | Etiqueta "Grabación real · sandbox de PayPal" · *Sees the stall and the total before paying.* | "Ve el puesto y el total antes de pagar, y paga con PayPal." | **Existe:** D ≈15,2–20,8 s (recortar barra con IP) |
| 10 | 0:52–0:57 | Datos de tarjeta difuminados | *PayPal sandbox test card.* | — | **Existe:** D ≈20,8–25,0 s a 2× |
| 11 | 0:57–1:07 | La caja pasa de QR a **PAGADO** con el sonido | "**¡Pagado!**" grande en verde · *Only when PayPal captures the payment.* | (2 s de silencio para el sonido) "Solo cuando PayPal captura el pago." | **Existe:** B 48,0–54,0 s (cambio ≈50,8 s; sonido 50,8–53,4 s) |
| 12 | 1:07–1:12 | Teléfono del cliente: "Payment received! Thank you." | *The customer sees it too.* | "Y el cliente también lo ve." | **Existe:** D ≈25,7–28,0 s |
| 13 | 1:12–1:16 | Tarjeta crema | "Una captura falsa **no suena**." | "Una captura de pantalla falsa no suena." | **Crear** en editor |
| 14 | 1:16–1:24 | Teléfono de la vendedora: PIN, $95, QR, PAGADO verde | *Same flow from her phone.* | "Lo mismo desde su teléfono." | **Existe:** `M/app-charge.mp4` 0–17 s (acelerar a 2×) |
| 15 | 1:24–1:36 | Oficina del puesto: venta de 40 MXN en la lista → pasaporte de ventas con QR → `/verify` dice válido | *Every sale is recorded. Her sales become her history.* | "Cada venta queda registrada. Sin historial bancario, sus ventas son su historial." | **Grabar** (G2) |
| 16 | 1:36–1:42 | Render de la carcasa (`docs/img/voice-box-exterior.png`) con zoom lento | "**Próximamente:** carcasa impresa y tocar para pagar (NFC)" | "Lo que sigue: carcasa impresa y pago con un toque." | **Existe:** imagen del repo |
| 17 | 1:42–1:52 | Tarjeta final con logo | "**Paygenti** · Di el precio. Cobra con PayPal." · URL de la landing · "Demo en el sandbox de PayPal: ningún pago es real." | "Paygenti. Di el precio, cobra con PayPal." | **Crear** en editor |

### Tomas por grabar

- **G1 — Problema con efectivo (8 s).** Teléfono horizontal, 1080p 30 fps, luz de ventana lateral,
  mesa de madera o mantel. Plano cenital cerrado: una mano entrega un billete de 100, la otra busca
  cambio en un frasco de monedas y no alcanza (4 s). Segundo plano, mismo encuadre: la mano abre y
  cierra el frasco vacío (3 s). Sin caras, sin logos de bancos ni apps reales. Sin sonido directo
  necesario (sirve el ruido de monedas).
- **G2 — Oficina y pasaporte (12 s).** Grabación de pantalla del teléfono (iOS: centro de control →
  grabar; activar "No molestar" antes) en la URL pública de Vercel/Render, nunca en la IP local.
  1) Después de hacer una venta de 40 MXN en sandbox, abrir `/backoffice`, PIN `1234`, quedarse 3 s en
  la lista de ventas de hoy. 2) Abrir el panel **Pasaporte de ventas**, esperar a que salga el QR (3 s).
  3) Tocar el enlace a `/verify` y quedarse 3 s en el resultado válido. Desplazar despacio; dedo quieto
  al final de cada paso.
- **G3 (opcional, mejora la 11).** Repetir B con el teléfono en trípode, 16:9, caja centrada, y el
  teléfono del cliente entrando en cuadro para pagar; deja ver causa y efecto en una sola toma.
- **Voz en off.** 15 frases de la tabla, cada una tres veces, en un archivo; elegir la mejor en el editor.

Edición: el `scripts/edit-demo.sh` actual pone stickers por fracción del clip; para este guion conviene
un editor de línea de tiempo (CapCut/DaVinci) o un `timeline.json` como el de knowni. Exportar con el
comando de `docs/landing.md` → `web/public/media/demo.mp4` (1280×720, < 15 MB).

## 4. Landing más interactiva (inspirado en el sitio "ProofTube" / Prufture)

Prufture usa: secciones numeradas ("01 · The Mission"), pasos que se revelan al hacer scroll, una
secuencia de estados `OFFLINE → SENT → CONFIRMED`, una cinta de palabras clave y tarjetas con QR para
abrir en el teléfono. Ideas para `web/landing.html`, ordenadas por impacto/esfuerzo, cada una < 1 h:

1. **Simulador de venta en el hero (~45 min).** Un mini "caja" en HTML/CSS con 4 estados: cara dormida
   → "Te escucho…" → "40 MXN + QR" → "¡Pagado!" verde, con botón "Simular una venta" y el chime opcional.
   Es la idea del producto en 5 s, sin depender de un video.
2. **Tarjeta "Ábrelo en tu teléfono" con QR (~30 min).** QR estático (SVG generado en build) a `/judge`
   o `/soundbox?terminal=rosa-01`, como las tarjetas de instalación de Prufture. El jurado prueba en
   su propio teléfono sin teclear URL.
3. **Línea de estados `ESPERANDO → CAPTURADO → PAGADO` (~30 min).** Reemplaza el texto del paso 3 por
   la secuencia visual; un interruptor "Captura falsa" muestra que el estado se queda en ESPERANDO y no
   suena. Explica la promesa central mejor que un párrafo.
4. **Secciones numeradas + revelado al hacer scroll (~30 min).** "01 · El problema", "02 · Cómo
   funciona", "03 · Confianza"; `IntersectionObserver` para animar los 3 pasos, desactivado con
   `prefers-reduced-motion`.
5. **Cinta de palabras clave bajo el hero (~15 min).** "COBRA POR VOZ • PAYPAL SANDBOX • PAGADO SOLO AL
   CAPTURAR • TU PIN MUEVE EL DINERO"; animación CSS pausada con movimiento reducido. Bajo impacto,
   casi gratis.

Todas deben pasar `e2e/landing.spec.ts` (axe AA claro/oscuro, sin desborde 320–1280, objetivos ≥ 44 px).
