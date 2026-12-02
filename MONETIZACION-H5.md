# Monetización H5 — preparación (sin publicar)
Dominio: https://girayadivina.com. Rama de pruebas, no fusionar hasta validar.
- Alta: https://adsense.google.com/ y agregar el dominio.
- Solicitar H5: https://support.google.com/adsense/answer/1705831
- Alta AdMob: https://admob.google.com/; vincular la ficha Android existente cuando corresponda.
- Referencia: https://developers.google.com/ad-placement/apis/adbreak y https://developers.google.com/ad-placement/docs/test
- No usar el índice de migración del repositorio anterior. El código publicado actual está aquí (CNAME).
- gya-ads.js es un adaptador preliminar aislado. No se carga desde index.html ni realiza solicitudes automáticamente.
- Obtener ID real de editor ca-pub-... y aprobación H5; revisar público objetivo, familias, consentimiento/CMP, privacidad, ads.txt y requisitos Play Console antes de activar. Nunca insertar datos de pago, credenciales ni ID de prueba como si fuera de producción.
- Inicializar solo cuando exista aprobación y consentimiento aplicable, en modo de prueba primero. El adaptador no se ejecuta en la ruta /tele ni en agentes TV reconocidos; confirmar exclusión por contexto real de sala/TV además del detector.
- Conectar únicamente a una acción voluntaria para avanzar desde resultados de una partida individual ya guardada; implementar pausa y reanudación reales de música, juego y temporizadores. No integrar con sala multijugador, recuperación de partidas, carga inicial ni durante partidas activas.
- Frecuencia propuesta: una oportunidad cada tres partidas y mínimo tres minutos entre anuncios. Google decide si entrega anuncios.
- AdMob: verificar compatibilidad de la TWA y políticas específicas; no asumir que un SDK WebView funciona en una TWA. No tocar app Android/TV ni cambiar fichas sin validar.
- Pendiente: integración en el índice real, pruebas de navegador con anuncios simulados, consentimiento y datos reales de Google. No está monetizando todavía.
