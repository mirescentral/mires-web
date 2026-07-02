"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Image as ImageIcon, Loader2, Upload } from "lucide-react";

interface CardCargaProps {
  seccion: string;
  titulo: string;
  descripcion: string;
}

type UploadResponse = {
  status?: string;
  seccion?: string;
  message?: string;
};

function FilaCargaMultimedia({ seccion, titulo, descripcion }: CardCargaProps) {
  const [archivo, setArchivo] = useState<File | null>(null);
  const [isPending, setIsPending] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const router = useRouter();
  const inputId = `imagen-${seccion}`;

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0] ?? null;
    setErrorMessage("");

    if (selectedFile && selectedFile.type !== "image/png") {
      setArchivo(null);
      setErrorMessage("Selecciona una imagen PNG.");
      event.target.value = "";
      return;
    }

    if (selectedFile && selectedFile.size > 5 * 1024 * 1024) {
      setArchivo(null);
      setErrorMessage("La imagen no puede superar los 5 MB.");
      event.target.value = "";
      return;
    }

    setArchivo(selectedFile);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!archivo) return;

    setIsPending(true);
    setErrorMessage("");

    const formData = new FormData();
    formData.append("seccion", seccion);
    formData.append("imagen", archivo);

    try {
      const response = await fetch("/api/multimedia", {
        method: "POST",
        body: formData,
      });

      const data = (await response.json()) as UploadResponse;

      if (response.ok && data.status === "success") {
        setArchivo(null);
        router.push(`/admin/multimedia?success=true&actualizado=${encodeURIComponent(data.seccion ?? seccion)}`);
        router.refresh();
        return;
      }

      setErrorMessage(data.message ?? "No fue posible cargar la imagen.");
    } catch {
      setErrorMessage("Ocurrió un error de conexión. Intenta nuevamente.");
    } finally {
      setIsPending(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col justify-between gap-6 border border-[#E6E5E1] bg-white p-6 text-left transition-colors hover:border-[#0A0A0A] md:flex-row md:items-center"
    >
      <div className="flex max-w-md items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#E6E5E1] bg-[#F9F8F6] text-[#0A0A0A]">
          <ImageIcon aria-hidden="true" size={20} strokeWidth={1.5} />
        </div>
        <div>
          <h3 className="mb-1 font-serif text-lg text-[#0A0A0A]">{titulo}</h3>
          <p className="text-xs font-light leading-relaxed text-[#737373]">{descripcion}</p>
          {errorMessage && (
            <p role="alert" className="mt-2 text-xs font-medium text-red-700">
              {errorMessage}
            </p>
          )}
        </div>
      </div>

      <div className="flex w-full shrink-0 flex-col items-stretch gap-4 sm:flex-row sm:items-center md:w-auto">
        <div className="min-w-[120px] text-center sm:text-right">
          <label
            htmlFor={inputId}
            className="inline-block cursor-pointer border-b border-[#0A0A0A] pb-0.5 text-xs font-semibold uppercase tracking-widest text-[#0A0A0A] transition-colors hover:text-[#737373]"
          >
            {archivo ? "Cambiar archivo" : "Seleccionar PNG"}
          </label>
          <input
            id={inputId}
            type="file"
            accept="image/png"
            className="sr-only"
            onChange={handleFileChange}
          />
          {archivo && (
            <p className="mt-1 flex items-center justify-center gap-1 text-xs font-medium text-green-700 sm:justify-end">
              <CheckCircle2 aria-hidden="true" size={12} /> Adjunto
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isPending || !archivo}
          className="flex items-center justify-center gap-2 bg-[#0A0A0A] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#737373] disabled:bg-[#E6E5E1] disabled:text-[#737373]"
        >
          {isPending ? "Subiendo" : "Cargar"}
          {isPending ? (
            <Loader2 aria-hidden="true" size={12} className="animate-spin" />
          ) : (
            <Upload aria-hidden="true" size={12} />
          )}
        </button>
      </div>
    </form>
  );
}

export default function FormularioMultimedia() {
  return (
    <div className="w-full space-y-6">
      <FilaCargaMultimedia seccion="hero" titulo="Portada Principal (Landing Hero)" descripcion="Fotografía a pantalla completa regulada por opacidad para la primera sección de inicio de la web." />
      <FilaCargaMultimedia seccion="soy-nuevo" titulo="Fondo Geométrico: Soy Nuevo" descripcion="Aplica una textura multimedia sobre el contenedor del formulario Déjanos tus datos." />
      <FilaCargaMultimedia seccion="ministerios" titulo="Fondo Geométrico: Ministerios" descripcion="Inyecta una fotografía sutil sobre el bloque de cabecera principal de la cartelera de Ministerios." />
      <FilaCargaMultimedia seccion="quienes-somos" titulo="Fondo Geométrico: Quiénes Somos" descripcion="Establece la imagen corporativa o pastoral difuminada sobre el bloque introductorio." />
    </div>
  );
}
