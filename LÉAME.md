# COPHONE

Tienda de celulares con React, API en Supabase Edge Functions y PostgreSQL; frontend publicado en Cloudflare Pages Free.

## Archivos
- índice.html: documento de entrada; conserva su nombre original.
- estilos.css: diseño responsive, tipografía y estilos.
- script.js: aplicación React compilada, lista para el navegador.
- src/app.jsx: componentes y funciones de React.
- src/catalogo.json: fichas técnicas e imágenes de los equipos; el servidor decide precios y disponibilidad.
- activos/: imágenes oficiales, logotipo y fuente local Manrope.
- backend/: API, integración de correo, proxy de Cloudflare y migración de pedidos.
- construir.mjs y package.json: herramientas para recompilar.

## Uso
La tienda está publicada en https://cophone.pages.dev/. Abrir índice.html permite explorar el catálogo local; cuentas y envío de pedidos requieren la versión publicada y conexión a la API.

Para editar React: npm ci y npm run build. El resultado se escribe en script.js. No se necesita Node ni instalar nada para visitar la tienda.

## Pedidos
Se pueden solicitar hasta diez modelos y cinco unidades por modelo sin crear una cuenta. El pedido se guarda en Supabase con una referencia. Los precios pendientes se cotizan; un pedido no confirma stock, entrega, compra ni pago. Los pagos continúan como Próximamente.

El vendedor usa #/vendedor e inicia sesión con la cuenta administradora. Puede consultar los últimos 50 pedidos, cambiar su estado y reintentar avisos pendientes. El panel se actualiza cada 30 segundos mientras esté visible.

## Avisos
Resend envía el aviso al correo privado de administración guardado en COPHONE_CONFIG; puede indicarse otro destinatario mediante ORDER_NOTIFICATION_EMAIL. La API utiliza el secreto RESEND_API_KEY de Supabase y el remitente de prueba onboarding@resend.dev, limitado al correo de la cuenta de Resend. Para un remitente propio se requiere un dominio verificado; no se compró ninguno. El estado sent significa aceptado por el proveedor; no es una confirmación de lectura.

El pedido se conserva aunque falle el correo. El reintento del navegador no duplica pedidos ni envíos. Las cantidades y productos se validan en el servidor y los precios del navegador no se aceptan.

## Seguridad y recursos
Los secretos permanecen en Supabase/Cloudflare, nunca en el frontend. El token privado protege el paso entre Cloudflare y Supabase; se conserva la comprobación JWT del gateway. Las tablas privadas tienen RLS y no permiten acceso anónimo. Las cuentas previas de Cloudflare no se copiaron.

Las nuevas imágenes van en activos/productos. Los productos deben publicarse mediante la administración y tener su ficha en src/catalogo.json para disponer de metadatos e imagen. La clave de activación del propietario se conserva fuera de esta carpeta.

## Código anterior
Los archivos D1 de la primera versión que permanecen en el repositorio son históricos. La API actual es backend/index.ts y las migraciones actuales son 003, 004 y 006; no se usa el antiguo preparador D1 para esta versión React.

## Variables del despliegue
Cloudflare: COPHONE_EDGE_TOKEN (secreto compartido) y SUPABASE_ANON_KEY (clave anónima del proyecto, compatible con JWT). Supabase: COPHONE_PROXY_TOKEN, COPHONE_CONFIG y RESEND_API_KEY como secretos. ORDER_NOTIFICATION_EMAIL es opcional y, si falta, se usa el correo administrador de COPHONE_CONFIG. Nunca subir valores reales de configuración al repositorio.
