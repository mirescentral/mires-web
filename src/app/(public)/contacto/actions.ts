"use server";

import { Resend } from "resend";
import { createClient } from "@/utils/supabase/server";

function escapeHtml(value: string) {
  return value.replace(/[&<>'"]/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "'": "&#39;",
      '"': "&quot;",
    };
    return entities[character];
  });
}

export async function enviarMensaje(formData: FormData) {
  const nombre = String(formData.get("nombre") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const mensaje = String(formData.get("mensaje") ?? "").trim();

  if (nombre.length < 2 || nombre.length > 100 || mensaje.length < 10 || mensaje.length > 3000) {
    return { success: false, error: "Revisa los datos ingresados." };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160) {
    return { success: false, error: "Ingresa un correo electrónico válido." };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("mensajes_contacto").insert([{ nombre, email, mensaje }]);

  if (error) {
    console.error("Error guardando mensaje:", error);
    return { success: false, error: "No fue posible guardar el mensaje." };
  }

  if (process.env.RESEND_API_KEY) {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const safeNombre = escapeHtml(nombre);
    const safeEmail = escapeHtml(email);
    const safeMensaje = escapeHtml(mensaje);

    const { error: emailError } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL ?? "Mires Web <onboarding@resend.dev>",
      to: process.env.CONTACT_EMAIL ?? "contacto@mires.cl",
      replyTo: email,
      subject: `Nuevo mensaje de ${nombre}`,
      html: `
        <!doctype html>
        <html lang="es">
          <body style="margin:0;padding:40px;background:#F5F4F0;font-family:Arial,sans-serif;color:#0A0A0A;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
              <tr><td align="center">
                <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border:1px solid #E0DDD6;">
                  <tr><td style="background:#0A0A0A;padding:32px 48px;color:#ffffff;font-family:Georgia,serif;font-size:24px;font-weight:bold;">mires.</td></tr>
                  <tr><td style="padding:40px 48px;">
                    <p style="margin:0 0 8px;font-size:11px;letter-spacing:.15em;text-transform:uppercase;color:#737373;">Formulario de contacto</p>
                    <h1 style="margin:0 0 32px;font-family:Georgia,serif;font-size:32px;">Nuevo mensaje recibido</h1>
                    <p><strong>Nombre:</strong> ${safeNombre}</p>
                    <p><strong>Correo:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
                    <p style="white-space:pre-wrap;line-height:1.7;"><strong>Mensaje:</strong><br>${safeMensaje}</p>
                  </td></tr>
                </table>
              </td></tr>
            </table>
          </body>
        </html>`,
    });

    if (emailError) console.error("El mensaje se guardó, pero el correo falló:", emailError);
  }

  return { success: true };
}
