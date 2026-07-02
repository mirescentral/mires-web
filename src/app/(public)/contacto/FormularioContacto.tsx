"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { enviarMensaje } from "./actions";

export default function FormularioContacto() {
  const [isPending, setIsPending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(formData: FormData) {
    setIsPending(true);
    setErrorMessage("");

    try {
      const result = await enviarMensaje(formData);

      if (!result.success) {
        setErrorMessage(result.error ?? "No fue posible enviar el mensaje.");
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
      <div role="status" className="flex min-h-[400px] h-full flex-col items-center justify-center bg-eden-cream p-10 text-center md:p-16">
        <CheckCircle2 aria-hidden="true" size={40} className="mb-6 text-eden-black" />
        <h2 className="mb-4 font-serif text-3xl">¡Mensaje enviado!</h2>
        <p className="text-sm font-light text-eden-muted">
          Gracias por escribirnos. Nuestro equipo te contactará a la brevedad.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-eden-cream p-10 md:p-16">
      <h2 className="mb-8 font-serif text-3xl">Envíanos un mensaje</h2>
      <form action={handleSubmit} className="space-y-8">
        <div>
          <label htmlFor="contacto-nombre" className="mb-3 block text-xs font-semibold uppercase tracking-widest text-eden-black/70">
            Nombre completo
          </label>
          <input
            id="contacto-nombre"
            type="text"
            name="nombre"
            autoComplete="name"
            maxLength={100}
            required
            className="w-full rounded-none border-b border-eden-stone bg-transparent py-3 text-eden-black outline-none transition-colors focus:border-eden-black"
          />
        </div>

        <div>
          <label htmlFor="contacto-email" className="mb-3 block text-xs font-semibold uppercase tracking-widest text-eden-black/70">
            Correo electrónico
          </label>
          <input
            id="contacto-email"
            type="email"
            name="email"
            autoComplete="email"
            inputMode="email"
            maxLength={160}
            required
            className="w-full rounded-none border-b border-eden-stone bg-transparent py-3 text-eden-black outline-none transition-colors focus:border-eden-black"
          />
        </div>

        <div>
          <label htmlFor="contacto-mensaje" className="mb-3 block text-xs font-semibold uppercase tracking-widest text-eden-black/70">
            Mensaje
          </label>
          <textarea
            id="contacto-mensaje"
            name="mensaje"
            rows={5}
            minLength={10}
            maxLength={3000}
            required
            className="w-full resize-y rounded-none border-b border-eden-stone bg-transparent py-3 text-eden-black outline-none transition-colors focus:border-eden-black"
          />
        </div>

        {errorMessage && (
          <p role="alert" aria-live="assertive" className="text-sm font-medium text-red-700">
            {errorMessage}
          </p>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="mt-4 flex w-full items-center justify-center gap-3 bg-eden-black py-5 text-xs font-semibold uppercase tracking-[0.2em] text-eden-white transition-colors hover:bg-eden-muted disabled:bg-eden-stone disabled:text-eden-muted"
        >
          {isPending ? <Loader2 aria-hidden="true" className="h-5 w-5 animate-spin" /> : <ArrowRight aria-hidden="true" className="h-5 w-5" />}
          {isPending ? "Enviando..." : "Enviar mensaje"}
        </button>
      </form>
    </div>
  );
}
