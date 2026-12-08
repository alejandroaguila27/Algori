# Publicación de Algori

## Destino vigente

- Sitio: https://algori.mx y https://www.algori.mx.
- Acceso de administración: Tailscale, nodo `front01` (`100.105.142.124`).
- Raíz de Nginx: `/srv/sites/algori.mx/public`.
- Configuración: `/etc/nginx/sites-available/algori.mx`.
- Aplicación estática Angular; esta publicación no requiere reiniciar servicios.

## Versión publicada el 8 de diciembre de 2026

Se conservó la distribución de la landing y se incorporaron los logotipos originales,
la paleta verde petróleo y cobre ámbar, Quicksand para títulos y Plus Jakarta Sans
para textos. Las fuentes se sirven localmente y las referencias de marca incluyen
una versión derivada del contenido para renovar la caché.

El correo de contacto es `contacto@algori.mx` y el teléfono para llamadas y
WhatsApp es `+52 55 3023 1562`. Se actualizaron los enlaces y textos de inicio,
privacidad y términos en español e inglés.

- Compilación de producción: `npm run build -- --output-path tmp/validacion-contacto`.
- JavaScript principal: `main-5E22V3XW.js`.
- SHA-256 de `index.html`: `574a3d68604edae786070cc2285196fc2a0e9be0f127e3e6f0abba1c3f838ca2`.
- Los 21 archivos se cotejaron por SHA-256 en el destino y desde el sitio público.
- Se verificaron `/`, `/privacidad`, `/terminos`, el dominio con `www`, escritorio,
  móvil, temas, idioma, menú, imágenes y carga de fuentes.
- Se activó mediante intercambio atómico de directorios, conservando la versión
  anterior durante la comprobación. La configuración de Nginx permaneció intacta.

## Publicaciones posteriores

Consultar el registro global de despliegues y revalidar el destino efectivo.
Preparar y cotejar los archivos fuera de la raíz activa antes de sustituirla.
Conservar la reversión hasta validar el sitio público. Retirar los artefactos
anteriores únicamente después de guardar el código en la rama actual, subirlo
al remoto y confirmar el commit publicado. Mantener localmente los artefactos
de la versión activa en `dist/algori`.
