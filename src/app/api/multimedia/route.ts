import { NextResponse } from "next/server";
import { getAdminSession } from "@/utils/auth/admin";

const ARCHIVO_POR_SECCION = {
  hero: "foto-principal-hero.png",
  "soy-nuevo": "bg-soy-nuevo.png",
  ministerios: "bg-ministerios.png",
  "quienes-somos": "bg-quienes-somos.png",
} as const;

const MAX_FILE_SIZE = 5 * 1024 * 1024;

export async function POST(request: Request) {
  try {
    const { supabase, isAdmin } = await getAdminSession();

    if (!isAdmin) {
      return NextResponse.json({ status: "error", message: "No autorizado" }, { status: 403 });
    }

    const formData = await request.formData();
    const archivo = formData.get("imagen");
    const seccion = formData.get("seccion");

    if (!(archivo instanceof File) || typeof seccion !== "string") {
      return NextResponse.json({ status: "error", message: "Solicitud inválida" }, { status: 400 });
    }

    if (!(seccion in ARCHIVO_POR_SECCION)) {
      return NextResponse.json({ status: "error", message: "Sección inválida" }, { status: 400 });
    }

    if (archivo.type !== "image/png") {
      return NextResponse.json({ status: "error", message: "La imagen debe estar en formato PNG" }, { status: 415 });
    }

    if (archivo.size > MAX_FILE_SIZE) {
      return NextResponse.json({ status: "error", message: "La imagen no puede superar los 5 MB" }, { status: 413 });
    }

    const nombreArchivo = ARCHIVO_POR_SECCION[seccion as keyof typeof ARCHIVO_POR_SECCION];
    const buffer = Buffer.from(await archivo.arrayBuffer());

    const { error } = await supabase.storage.from("recursos_web").upload(nombreArchivo, buffer, {
      contentType: "image/png",
      cacheControl: "3600",
      upsert: true,
    });

    if (error) {
      console.error("Error cargando imagen:", error);
      return NextResponse.json({ status: "error", message: "No fue posible cargar la imagen" }, { status: 500 });
    }

    return NextResponse.json({ status: "success", seccion });
  } catch (error: unknown) {
    console.error("Error del servidor:", error);
    return NextResponse.json({ status: "error", message: "Error interno del servidor" }, { status: 500 });
  }
}
