"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/utils/auth/admin";

type SedePayload = {
  nombre: string;
  direccion: string;
  horarios: string;
  whatsapp: string;
  map_url?: string;
};

function getSedePayload(formData: FormData): SedePayload | null {
  const nombre = String(formData.get("nombre") ?? "").trim();
  const direccion = String(formData.get("direccion") ?? "").trim();
  const horarios = String(formData.get("horarios") ?? "").trim();
  const whatsapp = String(formData.get("whatsapp") ?? "").trim();
  const mapUrl = String(formData.get("map_url") ?? "").trim();

  if (!nombre || nombre.length > 120) return null;

  if (mapUrl || whatsapp) {
    try {
      if (mapUrl) new URL(mapUrl);
      if (whatsapp) new URL(whatsapp);
    } catch {
      return null;
    }
  }

  return {
    nombre,
    direccion,
    horarios,
    whatsapp,
    ...(mapUrl ? { map_url: mapUrl } : {}),
  };
}

function revalidateSedes() {
  revalidatePath("/");
  revalidatePath("/soy-nuevo");
  revalidatePath("/contacto");
  revalidatePath("/admin/sedes");
}

export async function actualizarSede(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id") ?? "").trim();
  const payload = getSedePayload(formData);

  if (!id || !payload) redirect("/admin/sedes?error=datos_invalidos");

  const { error } = await supabase.from("sedes").update(payload).eq("id", id);
  if (error) {
    console.error("Error al actualizar sede:", error);
    redirect("/admin/sedes?error=guardar");
  }

  revalidateSedes();
  redirect("/admin/sedes?success=actualizado");
}

export async function crearSede(formData: FormData) {
  const { supabase } = await requireAdmin();
  const payload = getSedePayload(formData);

  if (!payload) redirect("/admin/sedes?error=datos_invalidos");

  const { error } = await supabase.from("sedes").insert([payload]);
  if (error) {
    console.error("Error al crear sede:", error);
    redirect("/admin/sedes?error=guardar");
  }

  revalidateSedes();
  redirect("/admin/sedes?success=creado");
}

export async function eliminarSede(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id") ?? "").trim();

  if (!id) redirect("/admin/sedes?error=datos_invalidos");

  const { error } = await supabase.from("sedes").delete().eq("id", id);
  if (error) {
    console.error("Error al eliminar sede:", error);
    redirect("/admin/sedes?error=eliminar");
  }

  revalidateSedes();
  redirect("/admin/sedes?success=eliminado");
}
