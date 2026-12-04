# Llantería — Control de ingresos y cierre

Aplicación web local para registrar ingresos, gastos y cierres diarios de una llantería. No requiere instalar programas en una computadora ni configurar un servidor propio.

## Abrir e instalar en un celular

La aplicación debe publicarse en un alojamiento estático con HTTPS. Por ejemplo, puede publicarse gratis con GitHub Pages desde la rama `main` y la carpeta raíz del repositorio.

**Abrir la aplicación:**  
https://keyner-g.github.io/Llantersx/llanter_a_control_de_ingresos_y_cierre.html

Abre el enlace desde el navegador del celular con internet:

- **Android:** en Chrome, selecciona **Instalar aplicación** o **Agregar a pantalla principal** desde el menú.
- **iPhone o iPad:** abre el enlace en Safari, pulsa **Compartir** y selecciona **Agregar a pantalla de inicio**.

La primera visita requiere conexión a internet para cargar la app. Después de que cargue, sus archivos se guardan en el navegador y podrá abrirse sin conexión.

## Datos y copias de seguridad

Los registros se almacenan localmente en el navegador de ese dispositivo. No se sincronizan con GitHub ni con otros teléfonos o usuarios.

Usa las opciones de **Historial** para descargar copias de seguridad JSON y guardarlas en otro lugar. Borrar los datos del navegador puede eliminar los registros locales.

## Actualizaciones

Al publicar cambios, conserva juntos los archivos de la aplicación en la misma carpeta. Si cambian los recursos de la app, aumenta el valor de `CACHE_NAME` en `sw.js` para que los dispositivos descarguen la versión actualizada.

## Archivos de la aplicación

El HTML, el manifiesto, el *service worker*, los iconos y `tailwind-3.4.17.js` deben publicarse juntos. No abras el HTML como archivo local si quieres instalar la app o usarla sin conexión.
