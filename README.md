# Mires Web

Sitio institucional de Ministerio Restauración desarrollado con Next.js, React, Tailwind CSS y Supabase.

## Requisitos

- Node.js 20 o superior.
- Un proyecto Supabase con las tablas y el bucket utilizados por la aplicación.

## Configuración local

1. Instala las dependencias:

```bash
npm install
```

2. Completa las variables de entorno. Puedes usar `.env.example` como referencia.

3. Inicia el entorno de desarrollo:

```bash
npm run dev
```

4. Abre `http://localhost:3000`.

## Variables adicionales

- `NEXT_PUBLIC_WEBPAY_URL`: enlace real del portal Webpay. Mientras no exista, la página mostrará que el pago en línea estará disponible próximamente.
- `RESEND_FROM_EMAIL`: remitente verificado utilizado para los correos del formulario de contacto.
- `CONTACT_EMAIL`: destinatario de los mensajes de contacto.
- `ADMIN_EMAILS`: lista opcional de correos administrativos separados por coma.

El panel también reconoce `app_metadata.role = "admin"` o `user_metadata.role = "admin"`. Para no bloquear la instalación actual, si todavía no existe una configuración explícita de rol ni `ADMIN_EMAILS`, se mantiene el acceso para cualquier usuario autenticado. Al configurar cualquiera de esas opciones, la validación pasa a ser restrictiva.

## Comandos de validación

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Estructura principal

```text
src/app/(public)   Sitio público y su layout
src/app/admin      Panel administrativo protegido
src/app/login      Acceso administrativo
src/app/api        Endpoints internos
src/components     Componentes compartidos
src/utils          Supabase, autorización y fechas
```

Consulta `CAMBIOS_APLICADOS.md` para revisar las mejoras implementadas en esta versión.
