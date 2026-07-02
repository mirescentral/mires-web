# Cambios aplicados

## Arquitectura

- Se separó el sitio público del panel administrativo mediante el Route Group `src/app/(public)` sin cambiar las URL.
- Se creó un layout público con Navbar, Footer, enlace para saltar al contenido y un único landmark `main`.
- El login y el panel administrativo quedaron fuera del layout público.
- Se eliminaron componentes, rutas y acciones duplicadas que no estaban conectadas al flujo real.

## Diseño y experiencia

- Se agregaron utilidades compartidas para ancho de contenido, espaciado vertical, títulos y descripciones.
- El hero usa `100svh` para comportarse correctamente en navegadores móviles.
- Se añadieron microinteracciones discretas y soporte para `prefers-reduced-motion`.
- Se mantuvieron la paleta y las fuentes originales.
- Se corrigieron textos, jerarquía visual y llamadas a la acción que aparentaban funcionar sin hacerlo.

## Imágenes y rendimiento

- Las imágenes principales ahora usan `next/image`.
- Se configuraron los hosts remotos de Supabase y YouTube.
- Se eliminó el timestamp generado en cada render que anulaba la caché de imágenes.
- Se agregaron `sizes`, `priority` y textos alternativos apropiados.

## Formularios

- Los formularios de Contacto y Soy Nuevo ahora muestran estados de error accesibles dentro de la interfaz.
- Se agregó validación de longitud, formato de correo, teléfono y sede en servidor.
- Se eliminaron los `alert()`.
- Todos los campos tienen `label`, `id`, autocompletado y límites adecuados.
- Los datos interpolados en el correo se escapan antes de construir el HTML.

## Eventos

- Las fechas creadas desde el panel se interpretan en la zona horaria `America/Santiago`.
- La visualización pública y administrativa usa la misma zona horaria.
- Se añadió semántica con listas y elementos `time`.
- Las acciones ya no redirigen a éxito cuando Supabase devuelve un error.

## Administración y seguridad

- Se agregó una capa reutilizable de autorización administrativa.
- Las acciones de eventos, sedes y ministerios validan la sesión antes de modificar datos.
- El endpoint multimedia valida sesión, sección, tipo PNG y tamaño máximo de 5 MB.
- Los botones de eliminación tienen nombre accesible y confirmación.
- Los controles ocultos en hover también aparecen al navegar con teclado y en dispositivos táctiles.

## Navegación y accesibilidad

- El menú móvil informa su estado mediante ARIA, mueve el foco al abrirse, se cierra con Escape y bloquea el desplazamiento del fondo.
- Los enlaces activos usan `aria-current="page"`.
- Se corrigieron encabezados, landmarks, enlaces externos, íconos decorativos y etiquetas de formulario.
- Se ajustaron tamaños y opacidades de textos pequeños para mejorar contraste.
- Se agregó un foco visible global.

## Integraciones

- Las tarjetas de ministerios navegan a las páginas existentes cuando hay una ruta disponible.
- El botón de Webpay ahora depende de `NEXT_PUBLIC_WEBPAY_URL`; ya no utiliza `href="#"`.
- Los datos de contacto visibles son enlaces `mailto:` y `tel:`.

## Validación realizada

- ESLint: aprobado sin errores ni advertencias.
- TypeScript (`tsc --noEmit`): aprobado.
- Comprobaciones estáticas: sin etiquetas `label` desconectadas, sin `<img>` directos, sin tokens de estilo obsoletos y sin `main` anidados en el sitio público.
- El build no pudo completarse en el entorno de revisión porque el ZIP original incluía el binario SWC de macOS y el entorno Linux bloqueó la descarga automática del binario compatible. El código sí superó lint y TypeScript.
