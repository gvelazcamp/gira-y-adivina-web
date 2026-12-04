# Monetización — piloto 3/12/2026 (NO publicar)
Cuenta AdMob y aplicación Android aprobadas según correo de Google aportado el 04/12/2026. AdSense en revisión. Los archivos ads.txt y app-ads.txt ya existen en main. TV y producción no se modifican.

## Identificadores confirmados en AdMob
- Paquete: io.github.gvelazcamp.twa
- Aplicación: ca-app-pub-3661734143768014~7285031328
- Intersticial GYA_Android_EntrePartidas: ca-app-pub-3661734143768014/7819986433
- Bonificado GYA_Android_Recompensa: ca-app-pub-3661734143768014/3190476287
- Recompensa: 1 vida según confirmación del propietario.
- IDs de prueba oficiales Android: interstitial ca-app-pub-3940256099942544/1033173712; rewarded ca-app-pub-3940256099942544/5224354917. Revisar documentación antes del build.

## Qué implementa esta rama
Controlador, proveedor simulado local y conexión al popup real de vidas y botones de resultado de la ruleta individual contra bot en mapa. Una oportunidad cada tres resultados elegibles, separación mínima de 180 s. La vida se entrega solo al completar la simulación y si sigue siendo el mismo perfil sin vidas. No hay SDK, anuncios reales ni ingresos. Excluye TV, sala, extensiones y modos sociales del piloto.
Abrir localmente http://127.0.0.1:8000/?gyaAdsTest=1 (servidor HTTP en raíz). Usar perfil desechable; la simulación sí modifica el progreso local de ese perfil. Sin parámetro o fuera de localhost no hay proveedor ni botón.
Prueba de controlador: node tests/monetizacion.cjs. Prueba de navegador: node tests/monetizacion-browser.cjs (Playwright Chromium instalado).
No fusionar este piloto como implementación final.

## Android TWA
Los árboles Git de gira-y-adivina-web y gira-y-adivina-rioplatense no incluyen Gradle, AndroidManifest.xml ni LauncherActivity. Falta proyecto fuente Android/PWABuilder/Bubblewrap que generó el AAB vigente y procedimiento de firma autorizado. No migrar a WebView ni cambiar package, origen, Digital Asset Links o storage. Una TWA es una Custom Tab, no un WebView; el SDK nativo no se puede activar solo pegando IDs en HTML. Validar puente postMessage autenticado por origen, aplicación y sesión; presentar anuncios en Activity nativa permitida, retornar a TWA sin reiniciar el juego; usar callback oficial onUserEarnedReward una vez, validar la sesión/perfil y, si se requiere confianza del servidor, SSV. Probar en dispositivo con IDs de prueba y no solicitar/clicar anuncios reales durante pruebas. Documentación:
- https://developer.chrome.com/docs/android/post-message-twa
- https://developers.google.com/admob/android/quick-start
- https://developers.google.com/admob/android/test-ads
- https://developers.google.com/admob/android/rewarded
- https://developers.google.com/admob/android/privacy

## Web y TV
AdSense H5 Games requiere acceso aprobado; usar Ad Placement API, no IDs de bloques AdMob en JS: https://developers.google.com/ad-placement/docs/signup
TV se conserva sin anuncios. Google Ad Manager se evaluará tras AdSense, sin asumir que CTV es compatible con este juego.

## Checklist de publicación (bloqueante)
- [ ] Proyecto nativo y compilación de la app existente (mismo paquete y firma).
- [ ] Consentimiento real UMP/CMP conforme a regiones, audiencia y políticas; no realizar solicitudes antes de resolverlo. Configurar privacidad de menores y Families según público declarado.
- [ ] Actualizar política final con datos efectivamente recolectados por SDK/CMP, Google, finalidad, elecciones, retención y contacto. Revisar https://policies.google.com/technologies/partner-sites y https://support.google.com/googleplay/android-developer/answer/10787469.
- [ ] Declarar contiene anuncios y actualizar Seguridad de datos en Play Console antes de servir publicidad.
- [ ] Probar cierre sin premio, fallo/offline, doble toque, recuperación de perfil, sincronización, navegación, TV, guardado, audio, interrupciones, regresión móvil.
- [x] Aprobación de la aplicación en AdMob (04/12/2026).
- [ ] Probar AAB móvil en pista interna; no publicar en producción sin validación.
- [ ] Activación gradual controlada solo tras aprobar requisitos.

## Evidencia v19 recuperada (3/12/2026)
Se analizaron los archivos originales 19.aab y 19.apk aportados por el propietario. SHA-256: AAB e67554f2c9831a0b7397518ae3f6bcff7ed8dd67a6031cb79eb85bab3a0546d9; APK 95d26e0ea47416e497352d6c056ac710ea091b78c228196850420c242a64bbf4. La evidencia indica API 24/36, Android Browser Helper 2.7.4, billing helper 1.2.0, Play Billing 8.3.0, AGP 8.9.1, lanzador LEANBACK, banner de TV, origen adicional gvelazcamp.github.io y TvActivity que abre https://girayadivina.com/index.html?tele=1 y utiliza gyaTVRemote/gyaTVBack. Se ha preparado una reconstrucción experimental local con release bloqueado; no es la fuente original, no está compilada y no se considera equivalente. El SDK piloto sigue en un módulo separado. No subir APK/AAB, firmas ni secretos. Mantener versión 19 intacta.
La rama incluye también adaptador H5 aislado y tests de callbacks simulados. No carga SDK de Google, no activa H5 Games ni conecta a producción. Se añade exclusión explícita del parámetro tele en el piloto web. Antes de conectar proveedor real, completar consentimiento, pruebas y aprobación.

## Alcance autorizado 04/12/2026: v20 móvil, TV intacta
- Preparar v20 (versionCode 20) exclusivamente para teléfonos y tablets, con AdMob, sin cambiar el código de TV ni su AAB v19. Conservar íntegramente juegos, conexión del celular a Sala TV, compras, origen, identidad, datos y Supabase; excluir la distribución de v20 a televisores, no eliminar los controles de Sala TV del móvil.
- La consola actualmente comparte canal móvil/TV. BLOQUEO: no publicar v20 ni habilitar el canal exclusivo de TV hasta que se confirme la continuidad de distribución de v19 en TV; la separación es irreversible y Google contempla revisión. No inhabilitar TV. Revisar también distribución PC/XR antes del lanzamiento.
- Verificar la disponibilidad del AAB 19 original en el canal exclusivo y catálogo de TV antes de cualquier cambio móvil en producción. Si no se puede garantizar continuidad, detener publicación. https://support.google.com/googleplay/android-developer/answer/13295490
- AdMob real pendiente de implementación nativa y prueba; no se considera listo ni se usa el paquete piloto como sustituto de la app. Mantener rama aislada y comprobar regresiones con el código web actualizado.

## Avance de integración nativa experimental (04/12/2026)
Se sincronizó la rama de prueba con main en 3e823df0bb49e62dc2aa8643972adf7dc4037de6, preservando los juegos nuevos. Se añadió el proveedor web postMessage con correlación de sesión y solicitud, integración con el popup existente, y una actividad debug que usa UMP y los IDs oficiales de prueba. El receptor web se limita al origen girayadivina.com y al parámetro explícito gyaAdsNativeTest=1 en Android no-TV; el piloto excluye modos sociales, TV y extensiones. No habilitar ni fusionar en producción.
BLOQUEOS TÉCNICOS: Android Browser Helper 2.7.4 no expone la sesión TWA por API pública. El acceso por reflexión en el lanzador es SOLO experimental y debe sustituirse por una solución mantenible antes de release. Referencia https://github.com/GoogleChrome/android-browser-helper/issues/510 . La comunicación exige Digital Asset Links use_as_origin y certificado válido: no se modificó assetlinks.json de producción ni se autorizaron certificados debug. Preparar un origen de pruebas autorizado y comprobar en dispositivo Android que la Activity de anuncio puede abrirse desde la TWA sin perder la sesión, y que el navegador permite el canal. Las pruebas JS usan mensajes simulados: no prueban la entrega del SDK real ni la persistencia de datos reales. Ningún cambio a compras, Supabase, TV o Play Console. La compilación debug sigue sin ser un AAB publicable.

## Verificación de regresiones y firma (04/12/2026)
- La prueba de navegador con canal nativo simulado valida cancelación, recompensa única, exclusión TV y respeto a compra sin publicidad.
- La prueba de Billing simulado confirma los 10 IDs vigentes, cancelación, consumo de recarga y restauración de sin publicidad y pase. La prueba de cuenta con backend simulado pasó, incluyendo respaldo y recuperación entre dispositivos. Se actualizaron exclusivamente los textos esperados del test de cuenta para coincidir con la UI actual. Sala TV pasó su prueba automatizada.
- Evidencia: https://github.com/gvelazcamp/gira-y-adivina-web/actions/runs/47382596621 . La prueba de UI horizontal falla con idénticas medidas en main original 3e823df0bb49e62dc2aa8643972adf7dc4037de6 y en la rama de prueba; no se alteró ese diseño.
- Se verificó localmente que el almacén de claves aportado en el ZIP original es accesible y su certificado coincide con el del AAB 19. La clave y sus contraseñas NO se transfirieron a GitHub.
- Se preparó en esta rama (NO desplegada) la relación use_as_origin para el certificado de firma de Play identificado en el APK 19, conservando todas las relaciones existentes de assetlinks.json.
- Se inició una prueba del SDK real usando exclusivamente los IDs de ejemplo de Google en emulador descartable y paquete separado: https://github.com/gvelazcamp/gira-y-adivina-web/actions/runs/47382313184 . No equivale a verificar el canal TWA, las compras reales ni la actualización de una instalación de producción.
- Sigue bloqueada la compilación release y la publicación hasta validar TWA en dispositivo, consentimiento, actualización y distribución independiente de TV. No entregar un debug como AAB definitivo.

## 04/12/2026 — Comunicación y anuncio intersticial verificados
- Transporte Chrome/TWA real: ROUNDTRIP_OK https://github.com/gvelazcamp/gira-y-adivina-web/actions/runs/47399349017 (respuesta sintética).
- Anuncio intersticial oficial de prueba: AD_ROUNDTRIP_OK https://github.com/gvelazcamp/gira-y-adivina-web/actions/runs/47403435266 . Logs confirman carga, visualización, cierre y retorno por canal verificado. Se usó página de prueba HTTPS aislada, paquete twacheck e IDs de muestra de Google. No usuarios, ingresos ni datos reales.
- Próxima ejecución limitada al anuncio bonificado, con comprobación del callback real de recompensa. No modificar main ni publicar. Sigue pendiente validar release firmado, configuración de producción y compatibilidad final TV.
