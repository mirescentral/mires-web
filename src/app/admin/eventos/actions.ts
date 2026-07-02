"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/utils/auth/admin";
import { chileLocalDateTimeToUtc } from "@/utils/date/chile";

export async function crearEvento(formData: FormData) {
  const { supabase } = await requireAdmin();

  const titulo = String(formData.get("titulo") ?? "").trim();
  const fechaLocal = String(formData.get("fecha") ?? "").trim();
  const registroUrl = String(formData.get("registro_url") ?? "").trim();
  const sedeId = String(formData.get("sede_id") ?? "").trim();
  const fechaInterpretada = chileLocalDateTimeToUtc(fechaLocal);

  if (!titulo || titulo.length > 160 || !fechaInterpretada) {
    redirect("/admin/eventos?error=datos_invalidos");
  }

  if (registroUrl) {
    try {
      new URL(registroUrl);
    } catch {
      redirect("/admin/eventos?error=url_invalida");
    }
  }

  const { error } = await supabase.from("eventos").insert([
    {
      titulo,
      fecha: fechaInterpretada.toISOString(),
      registro_url: registroUrl || null,
      sede_id: sedeId || null,
    },
  ]);

  if (error) {
    console.error("Error al crear evento:", error);
    redirect("/admin/eventos?error=guardar");
  }

  revalidatePath("/eventos");
  revalidatePath("/admin/eventos");
  redirect("/admin/eventos?success=creado");
}

export async function eliminarEvento(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id") ?? "").trim();

  if (!id) redirect("/admin/eventos?error=datos_invalidos");

  const { error } = await supabase.from("eventos").delete().eq("id", id);

  if (error) {
    console.error("Error al eliminar evento:", error);
    redirect("/admin/eventos?error=eliminar");
  }

  revalidatePath("/eventos");
  revalidatePath("/admin/eventos");
  redirect("/admin/eventos?success=eliminado");
}
