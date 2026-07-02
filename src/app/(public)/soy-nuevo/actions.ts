"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/utils/supabase/server";

export async function registrarVisitante(formData: FormData) {
  const nombre = String(formData.get("nombre") ?? "").trim();
  const apellido = String(formData.get("apellido") ?? "").trim();
  const whatsapp = String(formData.get("whatsapp") ?? "").trim();
  const sedeId = String(formData.get("sede_id") ?? "").trim();

  if (nombre.length < 2 || nombre.length > 80 || apellido.length > 80) {
    return { success: false, error: "Revisa tu nombre y apellido." };
  }

  if (!/^[+\d][\d\s()-]{7,29}$/.test(whatsapp)) {
    return { success: false, error: "Ingresa un número de WhatsApp válido." };
  }

  if (!sedeId) {
    return { success: false, error: "Selecciona la sede que deseas visitar." };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("visitantes").insert([
    {
      nombre,
      apellido,
      whatsapp,
      sede_id: sedeId,
    },
  ]);

  if (error) {
    console.error("Error guardando visitante:", error);
    return { success: false, error: "Hubo un error al enviar tus datos." };
  }

  revalidatePath("/soy-nuevo");
  revalidatePath("/admin/visitantes");
  return { success: true };
}
