"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { registrarVisitante } from "./actions";

interface Sede {
  id: string;
  nombre: string;
}

export default function FormularioVisita({ sedes }: { sedes: Sede[] }) {
  const [isPending, setIsPending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(formData: FormData) {
    setIsPending(true);
    setErrorMessage("");

    try {
      const result = await registrarVisitante(formData);

      if (!result.success) {
        setErrorMessage(result.error ?? "No fue posible enviar tus datos.");
        return;
      }

      setIsSuccess(true);
    } catch {
      setErrorMessage("Ocurrió un problema de conexión. Intenta nuevamente.");
    } finally {
      setIsPending(false);
    }
  }

  if (isSuccess) {
    return (
      <div role="status" className="flex flex-col items-center border border-eden-stone/60 bg-eden-white p-8 text-center shadow-sm md:p-10">
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-700">
          <CheckCircle2 aria-hidden="true" size={32} />
        </div>
        <h2 className="mb-2 font-serif text-2xl font-bold text-eden-black">¡Datos enviados!</h2>
        <p className="text-eden-muted">
          Nos alegra mucho que decidas visitarnos. Uno de nuestros coordinadores te escribirá pronto por WhatsApp.
        </p>
      </div>
    );
  }

  const fieldClass = "w-full border border-eden-stone/60 bg-eden-cream px-4 py-3 text-eden-black outline-none transition-colors focus:border-eden-black focus:ring-1 focus:ring-eden-black";
  const labelClass = "mb-1 block text-sm font-medium text-eden-black";

  return (
    <div className="border border-eden-stone/60 bg-eden-white p-8 shadow-sm md:p-10">
      <h2 className="mb-2 font-serif text-3xl text-eden-black">Déjanos tus datos</h2>
      <p className="mb-8 text-sm font-light leading-relaxed text-eden-muted">
        Nos encantaría saludarte, enviarte información y ayudarte en tus primeros pasos.
      </p>

      <form action={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="visita-nombre" className={labelClass}>Nombre</label>
            <input id="visita-nombre" type="text" name="nombre" autoComplete="given-name" maxLength={80} className={fieldClass} placeholder="Tu nombre" required />
          </div>
          <div>
            <label htmlFor="visita-apellido" className={labelClass}>Apellido</label>
            <input id="visita-apellido" type="text" name="apellido" autoComplete="family-name" maxLength={80} className={fieldClass} placeholder="Tu apellido" />
          </div>
        </div>

        <div>
          <label htmlFor="visita-whatsapp" className={labelClass}>WhatsApp</label>
          <input id="visita-whatsapp" type="tel" name="whatsapp" autoComplete="tel" inputMode="tel" maxLength={30} className={fieldClass} placeholder="+56 9 1234 5678" required />
        </div>

        <div>
          <label htmlFor="visita-sede" className={labelClass}>¿A qué sede te gustaría asistir?</label>
          <select id="visita-sede" name="sede_id" className={fieldClass} required>
            <option value="">Selecciona una opción</option>
            {sedes.map((sede) => (
              <option key={sede.id} value={sede.id}>{sede.nombre}</option>
            ))}
          </select>
        </div>

        {errorMessage && (
          <p role="alert" aria-live="assertive" className="text-sm font-medium text-red-700">{errorMessage}</p>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="mt-4 flex w-full items-center justify-center gap-2 bg-eden-black px-6 py-4 text-sm font-bold text-eden-white transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-eden-muted disabled:translate-y-0 disabled:bg-eden-stone disabled:text-eden-muted"
        >
          {isPending ? <Loader2 aria-hidden="true" size={18} className="animate-spin" /> : <Send aria-hidden="true" size={18} />}
          {isPending ? "Enviando..." : "Enviar mis datos"}
        </button>

        <p className="mt-4 text-center text-xs text-eden-black/70">
          Tus datos están seguros con nosotros. No compartimos tu información.
        </p>
      </form>
    </div>
  );
}
