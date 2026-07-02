import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { createClient } from "@/utils/supabase/server";
import FormularioContacto from "./FormularioContacto";

export const metadata = { title: "Contacto | mires" };

export default async function ContactoPage() {
  const supabase = await createClient();
  const { data: sedes } = await supabase.from("sedes").select("*").order("nombre");

  return (
    <div className="min-h-screen bg-eden-cream pb-24 pt-32 text-eden-black">
      <div className="site-container">
        <header className="mb-20 max-w-4xl fade-in-up md:mb-28">
          <span className="mb-4 block text-xs font-bold uppercase tracking-[0.25em] text-eden-black/70">Contacto</span>
          <h1 className="page-title mb-8">Estamos aquí <br />para acompañarte.</h1>
          <p className="page-description font-light text-eden-muted">
            ¿Tienes alguna pregunta, necesitas oración o deseas saber más sobre cómo involucrarte? Escríbenos y nuestro equipo se pondrá en contacto contigo.
          </p>
        </header>

        <div className="grid grid-cols-1 items-start gap-16 md:gap-24 lg:grid-cols-12">
          <div className="border border-eden-stone/60 bg-eden-white p-0 shadow-sm lg:col-span-7">
            <FormularioContacto />
          </div>

          <div className="space-y-16 lg:col-span-5">
            <section className="space-y-6" aria-labelledby="informacion-general">
              <h2 id="informacion-general" className="font-serif text-2xl tracking-tight">Información general</h2>
              <div className="space-y-4 text-sm font-light text-eden-muted">
                <p className="flex items-center gap-4">
                  <Mail aria-hidden="true" size={18} className="shrink-0 text-eden-black" />
                  <a href="mailto:contacto@mirescentral.org" className="underline-offset-4 hover:underline">contacto@mirescentral.org</a>
                </p>
                <p className="flex items-center gap-4">
                  <Phone aria-hidden="true" size={18} className="shrink-0 text-eden-black" />
                  <a href="tel:+56223456789" className="underline-offset-4 hover:underline">+56 2 2345 6789</a>
                </p>
              </div>
            </section>

            <section className="space-y-8" aria-labelledby="nuestras-casas">
              <h2 id="nuestras-casas" className="font-serif text-2xl tracking-tight">Nuestras casas</h2>
              <div className="space-y-8 border-t border-eden-stone/60 pt-6">
                {sedes?.map((sede) => (
                  <article key={sede.id} className="space-y-3">
                    <h3 className="font-serif text-xl text-eden-black">{sede.nombre}</h3>
                    <div className="space-y-2 text-xs font-light leading-relaxed text-eden-muted">
                      <p className="flex items-start gap-3"><MapPin aria-hidden="true" size={14} className="mt-0.5 shrink-0 text-eden-black" /><span>{sede.direccion || "Dirección por confirmar"}</span></p>
                      <p className="flex items-center gap-3"><Clock aria-hidden="true" size={14} className="shrink-0 text-eden-black" /><span>{sede.horarios || "Horarios por confirmar"}</span></p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
