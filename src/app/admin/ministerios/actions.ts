"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/utils/auth/admin";

function getMinisterioPayload(formData: FormData) {
  const nombre = String(formData.get("nombre") ?? "").trim();
  const descripcionCorta = String(formData.get("descripcion_corta") ?? "").trim();
  const icono = String(formData.get("icono") ?? "Heart").trim();
  if (!nombre || nombre.length > 120 || descripcionCorta.length > 500) {
    return null;
  }

  return {
    nombre,
    descripcion_corta: descripcionCorta,
    icono,
  };
}

function revalidateMinisterios() {
  revalidatePath("/ministerios");
  revalidatePath("/admin/ministerios");
}

export async function actualizarMinisterio(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id") ?? "").trim();
  const payload = getMinisterioPayload(formData);

  if (!id || !payload) redirect("/admin/ministerios?error=datos_invalidos");

  const { error } = await supabase.from("ministerios").update(payload).eq("id", id);
  if (error) {
    console.error("Error al actualizar ministerio:", error);
    redirect("/admin/ministerios?error=guardar");
  }

  revalidateMinisterios();
  redirect("/admin/ministerios?success=actualizado");
}

export async function crearMinisterio(formData: FormData) {
  const { supabase } = await requireAdmin();
  const payload = getMinisterioPayload(formData);

  if (!payload) redirect("/admin/ministerios?error=datos_invalidos");

  const { error } = await supabase.from("ministerios").insert([payload]);
  if (error) {
    console.error("Error al crear ministerio:", error);
    redirect("/admin/ministerios?error=guardar");
  }

  revalidateMinisterios();
  redirect("/admin/ministerios?success=creado");
}

export async function eliminarMinisterio(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id") ?? "").trim();

  if (!id) redirect("/admin/ministerios?error=datos_invalidos");

  const { error } = await supabase.from("ministerios").delete().eq("id", id);
  if (error) {
    console.error("Error al eliminar ministerio:", error);
    redirect("/admin/ministerios?error=eliminar");
  }

  revalidateMinisterios();
  redirect("/admin/ministerios?success=eliminado");
}
