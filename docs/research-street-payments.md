<!-- research-street-payments.md: investigación de mercado para Paygenti (noviembre 2026): por qué los vendedores
     ambulantes de LatAm no cobran digital, cifras con fuente, competidores, la cuña de Paygenti y 3 datos para el video.
     No es docs/landing.md (texto de la página pública) ni devpost_draft.md (formulario de Devpost listo para pegar):
     aquí van datos y fuentes; si un dato pasa a la landing o a Devpost, se copia desde aquí con su fuente. -->

# Investigación: cobros digitales para vendedores de la calle (MX, CO, PE, BR)

> Investigado el 2026-11-12, ~30 min de búsqueda web. Las cifras son de prensa o de fuentes oficiales citadas por
> prensa salvo que se diga lo contrario; **(estimación)** marca datos sin metodología clara. Verificar contra la
> fuente primaria antes de ponerlos en pantalla.

## 1. El problema

La vendedora de la calle vive del efectivo, no porque no tenga celular, sino porque cobrar digital le cuesta más
que cobrar en billete:

1. **Informalidad.** Más de la mitad del empleo en México y Colombia, y casi 7 de cada 10 en Perú, es informal.
   Sin RFC ni cuenta de negocio, los adquirentes clásicos (terminal con 3.5 % + IVA) no son para ella.
2. **El efectivo sigue mandando.** 8 de cada 10 transacciones diarias en México son en efectivo (ABM, 2024); en
   bodegas peruanas, más del 70 %.
3. **Aceptar digital es una tarea técnica.** Sacar el QR, registrar llaves, abrir la app, revisar el saldo. Solo el
   12 % de los comercios mexicanos acepta pagos desde el celular. En Colombia, quienes tienen solo primaria y los
   mayores de 55 años son los que más batallan con Bre-B, sobre todo al registrar las llaves.
4. **Miedo al comprobante falso.** El fraude más común contra comerciantes en Perú, Colombia, Argentina e India es
   la captura de pantalla falsa ("Yape falso", "Nequi Glitch"), ahora también editada con IA. Yape y Nequi tuvieron
   que agregar códigos de verificación; la recomendación oficial es "revise su saldo", algo que no se hace con
   tres clientes en fila.
5. **Manos ocupadas, poca lectura.** El 29 % de los brasileños de 15 a 64 años es analfabeto funcional (INAF 2024).
   Una vendedora que despacha tacos no puede teclear un monto ni leer una notificación.

**Planteamiento en una línea:** los rieles de pago instantáneo ya existen (Pix, Yape, Bre-B, SPEI), pero cobrar
sigue pidiendo que la vendedora maneje un QR o una terminal y confíe en la pantalla del cliente; eso deja fuera a la
mitad informal de la región.

## 2. Cifras

| Dato | Valor | Año | Fuente |
| --- | --- | --- | --- |
| Informalidad laboral México | 55.0 % de la población ocupada | 4T 2025 | INEGI vía [Forbes MX](https://forbes.com.mx/tasa-de-informalidad-laboral-en-mexico-sube-a-55-en-el-cuarto-trimestre-de-2025/) |
| Informalidad Perú / Colombia / Brasil | 69.8 % / 54.3 % / 35.6 % | 2025 | OIT vía [ABC Color](https://www.abc.com.py/internacionales/2026/07/30/latinoamerica-experimenta-reduccion-de-desempleo-y-de-informalidad-en-2025-senala-la-oit/) |
| Transacciones diarias en efectivo, México | 8 de cada 10 | 2024 | [ABM, presentación 3-dic-2025](https://abm.org.mx/sala-de-prensa/img/fotogaleria/Presentacion_03_12_2025.pdf) |
| Efectivo en valor de venta en comercios, México | 35 % (era 76 % en 2014) | 2024 | Endeavor / Mercado Pago vía [DPL News](https://dplnews.com/?p=335995) |
| Comercios mexicanos que aceptan pago desde celular | 12 % | 2026 | Evertec vía [Tiempo.com.mx](https://tiempo.com.mx/tecnologia/uno-cada-ocho-comercios-acepta-cobros-celular-pleno-mundial-junio-2026/) |
| Micronegocios informales MX que aceptan débito / crédito | 10 % / 6 % | 2024 | Misma nota **(estimación, sin metodología)** |
| Adultos MX (18–70) con cuenta de ahorro formal | 63.0 % | 2024 | [INEGI, ENIF 2024](https://www.inegi.org.mx/contenidos/saladeprensa/boletines/2025/enif/ENIF2024_CP.pdf) |
| Adultos MX que dicen que casi todos los comercios aceptan tarjeta/transferencia | 45.5 % | 2024 | ENIF 2024 vía [El Imparcial](https://www.elimparcial.com/dinero/2025/03/23/aumentan-en-mexico-los-pagos-con-tarjeta-y-transferencias-enif-2024/) |
| Cuentas de dinero móvil, LatAm y Caribe | 37 % de adultos (22 % en 2021) | 2024 | [Banco Mundial, Global Findex 2025](https://www.worldbank.org/en/news/press-release/2025/07/16/mobile-phone-technology-powers-saving-surge-in-developing-economies) |
| Transacciones en pequeños comercios peruanos en efectivo | > 70 % | 2025 | BCRP vía [La Cámara](https://lacamara.pe/bcr-el-58-de-peruanos-ya-utiliza-billeteras-digitales-prexpe/?print=pdf) |
| Analfabetismo funcional Brasil (15–64) | 29 % | 2024 | [UNICEF Brasil / INAF](https://www.unicef.org/brazil/comunicados-de-imprensa/analfabetismo-funcional-nao-apresenta-melhora-e-alcanca-29-por-cento-dos-brasileiros-mesmo-patamar-de-2018-aponta-novo-levantamento-do-inaf) |
| Usuarios de WhatsApp en Brasil que mandan audios | 80 % | 2024 | Panorama Mobile Time / Opinion Box vía [Voxbooster](https://voxbooster.com/pt-BR/blog/voice-messaging-statistics-2026/) **(fuente secundaria)** |
| Bre-B: "sencillo" con posgrado vs. con primaria | 81 % vs. 67 % | 2025 | Pragma vía [Latam Fintech Hub](https://www.latamfintech.co/articles/bre-b-despega-pero-no-todos-saben-como-usarlo-pensionados-y-usuarios-con-baja-escolaridad-son-los-mas-rezagados) |
| Paytm (India): suscripciones a dispositivos de comercio (Soundbox y terminales) | 13.7 millones | sep 2025 | [YourStory](https://yourstory.com/2025/11/paytms-q2-ai-soundbox-cautious-postpaid-revival-bnpl-lending) |

## 3. Competidores

**"Volt", sin identificar.** No encontré un producto de cobro QR o soundbox llamado Volt en LatAm.
`prufture.voltarut.com` es *Prufture*, un prototipo de hackatón para reportes de campo comunitarios sin datos
personales (no tiene pagos). `voltarut.com` es una lista de espera para una app de carga de autos eléctricos en
Colombia. [Volt.io](https://volt.io/pix) existe, pero es infraestructura cuenta a cuenta para comercios globales
(incluye Pix), no un producto para vendedores. **Preguntarle al dueño cuál era.** El análogo real más cercano es
**Jota Fala Tap** (Brasil), en la tabla.

| Producto | País | Cómo cobra la vendedora | ¿Ella maneja QR o terminal? | ¿Confirmación verificada? | ¿Voz? |
| --- | --- | --- | --- | --- | --- |
| Paytm / PhonePe Soundbox | India | QR impreso + bocina que anuncia el monto | Sí, el QR estático | Sí (audio de la red) | Solo de salida; Paytm lanzó un "AI Soundbox" en oct 2025 ([Business Today](https://www.businesstoday.in/tech-today/launch/story/paytm-unveils-indias-first-ai-soundbox-for-merchants-shares-jump-25-after-launch-497139-2025-10-07)) |
| Pix QR | Brasil | QR estático o dinámico desde la app del banco | Sí | Notificación del banco | No. 148.3 M de personas lo usaron en dic 2025 ([Agência Brasil / BCB](https://agenciabrasil.ebc.com.br/economia/noticia/2025-12/pix-bate-recorde-e-supera-313-milhoes-de-transacoes-em-um-dia)) |
| Jota Fala Tap | Brasil | "Jota, cobra 200 reais no crédito" en WhatsApp; el teléfono se vuelve terminal (tap to phone) | El teléfono es la terminal | Sí | **Sí, entrada por voz** (mar 2026, [Latam Fintech Hub](https://www.latamfintech.co/articles/paytech-brasilena-jota-lanza-fala-tap-una-solucion-que-permite-cobrar-por-voz-desde-el-celular-sin-datafono)) |
| CoDi / DiMo (Banxico) | México | QR o cobro al número de celular desde la app bancaria | Sí | Notificación del banco | No. CoDi: 20.2 M de cuentas validadas, solo 3.09 M hicieron alguna operación ([Mobile Time](https://mobiletime.la/noticias/31/10/2025/transacciones-efectivo-mexico/)) |
| Bre-B / Nequi / Daviplata | Colombia | Llaves (celular, alfanuméricas) y QR | Sí: registrar llaves | Notificación; Nequi agregó verificación por QR del comprobante | No. 34.9 M de usuarios, 105 M de llaves (may 2026, [Infobae](https://www.infobae.com/colombia/2026/05/06/bre-b-disparo-sus-transacciones-en-colombia-y-ya-mueve-hasta-5-millones-de-operaciones-diarias/)) |
| Yape / Plin | Perú | QR o número de celular | Sí | Notificación; Yape agregó código de seguridad contra el "Yape falso" ([Peru Retail](https://www.peru-retail.com/yape-lanza-codigo-de-seguridad-para-evitar-yapeos-falsos-como-funciona/)) | No. Yape: 15.5 M de usuarios activos al mes ([Peru Retail](https://www.peru-retail.com/credicorp-destaca-crecimiento-de-yape-tras-llegar-a-mas-de15-millones-de-usuarios-activos-mensuales/)) |
| Mercado Pago Point / QR | MX, BR, AR… | Lector Point o QR; 3.5 % + IVA en Point MX ([Mercado Pago](https://www.mercadopago.com.mx/blog/comisiones-point-mercado-pago-mexico)) | Sí | Sí | No |
| Clip | México | Terminal o tap to pay; 3.6 % + IVA ([Tiendanube](https://www.tiendanube.com/mx/blog/cual-es-la-mejor-terminal-punto-de-venta-mexico/)) | Sí | Sí | No |
| SumUp | BR, CO, CL… | Lector o tap to pay | Sí | Sí | No (comisión en MX no verificada) |
| Redeban SoundBox / Bold SonoQR | Colombia | Terminal con QR dinámico y aviso sonoro ([La República](https://www.larepublica.co/finanzas/redeban-lanzo-soundbox-una-herramienta-que-integra-la-operacion-en-un-solo-datafono-4441524)) | Sí | Sí, con audio | Solo de salida |

**Validado:** todos piden que la vendedora produzca o maneje un QR, una llave o una terminal, y casi todos esperan
que *ella* lea la confirmación. El soundbox resolvió la mitad del problema (el oído confirma, no los ojos); nadie en
LatAm, salvo Jota en Brasil, resolvió la otra mitad (la *entrada* por voz). Y Jota no anuncia el pago en el
mostrador ni le da a la vendedora un historial que pueda llevarse.

## 4. Por qué la voz baja la barrera

- **El soundbox ya demostró que el oído sirve como interfaz:** Paytm suma 13.7 M de suscripciones a dispositivos, y
  un estudio de BofA en Mumbai vio Paytm Soundbox en más del 85 % de 50 comercios
  ([Outlook Business](https://www.outlookbusiness.com/enterprise/bofa-research-paytm-soundbox-first-to-bring-audio-based-payments-confirmations-dominates-the-market-6795)).
  Paytm sacó una versión solar pensada para vendedores ambulantes
  ([Angel One](https://www.angelone.in/news/share-market/paytm-introduces-solar-soundbox-empoweing-indian-merchants)).
- **LatAm ya habla con su teléfono:** el 80 % de los usuarios brasileños de WhatsApp manda audios, y según datos de
  Meta citados por Heineken, Brasil manda 4 veces más notas de voz que cualquier otro mercado
  ([AI Spectrum](https://aispectrumindia.com/news/10/369/heineken-launches-new-whatsapp-technology-that-swaps-voice-notes-for-real-life-conversations-over-a-beer.html), **fuente secundaria**).
- **La voz esquiva la lectura y el tecleo:** con 29 % de analfabetismo funcional en Brasil y las mayores
  dificultades con Bre-B entre quienes tienen solo primaria y los mayores de 55 años, decir "cóbrame cuarenta
  pesos" quita los pasos que más cuestan: escribir el monto y encontrar el QR.
- **El fraude de pantalla pide una confirmación que no venga del cliente:** el consejo de Yape, Nequi y de las
  guías indias es el mismo: no confíes en la captura, confirma en tu cuenta
  ([Infobae](https://www.infobae.com/tecno/2026/08/12/como-identificar-las-falsas-capturas-de-pantalla-que-comprueban-pagos-de-mercado-pago-nequi-y-mas/),
  [Razorpay](https://razorpay.com/learn/fake-payment-screenshot-scam/)).

## 5. Por qué ahora y la cuña de Paygenti

**Por qué ahora:**

1. Los rieles instantáneos acaban de madurar: Pix tiene 5 años, Bre-B arrancó en octubre de 2025 y Yape y Plin son
   interoperables desde 2025. La gente que paga ya tiene la app; falta quien cobra.
2. La voz en español con acento local, con montos y monedas, ya es confiable y barata (LLM + speech-to-text).
3. El tap to phone creció 33 % en México de 2023 a 2024 (Mastercard, en la nota de Tiempo.com.mx) y el Mundial 2026
   empujó a las tienditas a cobrar digital.

**La cuña (voz entra, pago verificado sale, historial propio):**

| Barrera | Lo que hace Paygenti |
| --- | --- |
| Generar y mostrar un QR o teclear un monto | La vendedora **lo dice**; la IA entiende monto y moneda y la caja o el teléfono muestra el QR de PayPal (NFC planeado) |
| Comprobante falso | "¡Pagado!" suena **solo después de que PayPal captura el dinero**; una captura de pantalla no hace ruido |
| No sabe leer la notificación | La confirmación es **audio** en el mostrador, como el soundbox |
| Sin historial que le crea un prestamista | **Pasaporte de ventas** verificable, propiedad de la vendedora |
| Devoluciones y errores | Back office con PIN; la IA solo *propone* reembolsos y un candado de políticas decide |

Ojo, competidor directo: **Jota Fala Tap** ya cobra por voz en Brasil (desde marzo de 2026). Diferencias de
Paygenti: una caja física en el mostrador con anuncio de pago, PayPal como riel multi-país y multi-moneda, y el
pasaporte de ventas.

## 6. Tres datos para el video

1. **55 %** de quienes trabajan en México lo hacen en la informalidad (INEGI, 4T 2025).
2. **8 de cada 10** transacciones diarias en México siguen siendo en efectivo (ABM, 2024).
3. Solo **1 de cada 8** comercios mexicanos acepta pagos desde el celular (Evertec, 2026).

Respaldo si se quiere un dato de "esto funciona": **13.7 millones** de dispositivos de cobro de Paytm en India
demuestran que un comercio confía en un pago cuando lo *oye* (sep 2025).

## Fuentes

- INEGI, informalidad 4T 2025: https://forbes.com.mx/tasa-de-informalidad-laboral-en-mexico-sube-a-55-en-el-cuarto-trimestre-de-2025/
- OIT, informalidad 2025 por país: https://www.abc.com.py/internacionales/2026/07/30/latinoamerica-experimenta-reduccion-de-desempleo-y-de-informalidad-en-2025-senala-la-oit/
- ABM, efectivo en México: https://abm.org.mx/sala-de-prensa/img/fotogaleria/Presentacion_03_12_2025.pdf
- Endeavor / Mercado Pago, efectivo en comercios: https://dplnews.com/?p=335995
- Evertec, 12 % acepta celular: https://tiempo.com.mx/tecnologia/uno-cada-ocho-comercios-acepta-cobros-celular-pleno-mundial-junio-2026/
- INEGI, ENIF 2024: https://www.inegi.org.mx/contenidos/saladeprensa/boletines/2025/enif/ENIF2024_CP.pdf
- ENIF 2024, aceptación percibida: https://www.elimparcial.com/dinero/2025/03/23/aumentan-en-mexico-los-pagos-con-tarjeta-y-transferencias-enif-2024/
- Banco Mundial, Global Findex 2025: https://www.worldbank.org/en/news/press-release/2025/07/16/mobile-phone-technology-powers-saving-surge-in-developing-economies
- BCRP, efectivo en bodegas: https://lacamara.pe/bcr-el-58-de-peruanos-ya-utiliza-billeteras-digitales-prexpe/?print=pdf
- INAF 2024: https://www.unicef.org/brazil/comunicados-de-imprensa/analfabetismo-funcional-nao-apresenta-melhora-e-alcanca-29-por-cento-dos-brasileiros-mesmo-patamar-de-2018-aponta-novo-levantamento-do-inaf
- Audios en WhatsApp Brasil: https://voxbooster.com/pt-BR/blog/voice-messaging-statistics-2026/ y https://aispectrumindia.com/news/10/369/heineken-launches-new-whatsapp-technology-that-swaps-voice-notes-for-real-life-conversations-over-a-beer.html
- Bre-B, adopción por escolaridad: https://www.latamfintech.co/articles/bre-b-despega-pero-no-todos-saben-como-usarlo-pensionados-y-usuarios-con-baja-escolaridad-son-los-mas-rezagados
- Bre-B, usuarios y llaves: https://www.infobae.com/colombia/2026/05/06/bre-b-disparo-sus-transacciones-en-colombia-y-ya-mueve-hasta-5-millones-de-operaciones-diarias/
- Pix 2025: https://agenciabrasil.ebc.com.br/economia/noticia/2025-12/pix-bate-recorde-e-supera-313-milhoes-de-transacoes-em-um-dia
- CoDi / DiMo: https://mobiletime.la/noticias/31/10/2025/transacciones-efectivo-mexico/ y https://dplnews.com/por-que-fracaso-codi-pagos-qr-mexico/
- Yape, usuarios y código de seguridad: https://www.peru-retail.com/credicorp-destaca-crecimiento-de-yape-tras-llegar-a-mas-de15-millones-de-usuarios-activos-mensuales/ y https://www.peru-retail.com/yape-lanza-codigo-de-seguridad-para-evitar-yapeos-falsos-como-funciona/
- Comprobantes falsos: https://www.infobae.com/tecno/2026/08/12/como-identificar-las-falsas-capturas-de-pantalla-que-comprueban-pagos-de-mercado-pago-nequi-y-mas/ , https://www.eltiempo.com/economia/finanzas-personales/nequi-glitch-la-app-con-la-que-tumban-a-comercios-y-tiendas-con-comprobantes-falsos-823979 , https://restofworld.org/2023/fake-receipts-scammers-digital-shoplifting/es/ , https://razorpay.com/learn/fake-payment-screenshot-scam/
- Paytm: https://yourstory.com/2025/11/paytms-q2-ai-soundbox-cautious-postpaid-revival-bnpl-lending , https://www.outlookbusiness.com/enterprise/bofa-research-paytm-soundbox-first-to-bring-audio-based-payments-confirmations-dominates-the-market-6795 , https://www.businesstoday.in/tech-today/launch/story/paytm-unveils-indias-first-ai-soundbox-for-merchants-shares-jump-25-after-launch-497139-2025-10-07
- Jota Fala Tap: https://www.latamfintech.co/articles/paytech-brasilena-jota-lanza-fala-tap-una-solucion-que-permite-cobrar-por-voz-desde-el-celular-sin-datafono
- Comisiones MX: https://www.mercadopago.com.mx/blog/comisiones-point-mercado-pago-mexico y https://www.tiendanube.com/mx/blog/cual-es-la-mejor-terminal-punto-de-venta-mexico/
- Soundbox Colombia: https://www.larepublica.co/finanzas/redeban-lanzo-soundbox-una-herramienta-que-integra-la-operacion-en-un-solo-datafono-4441524
- Volt.io (no es el competidor): https://volt.io/pix ; referencia del dueño: https://prufture.voltarut.com/ (Prufture, reportes de campo, sin pagos)
