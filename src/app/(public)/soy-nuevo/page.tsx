import { Clock, MapPin } from "lucide-react";
import { createClient } from "@/utils/supabase/server";
import FormularioVisita from "./FormularioVisita";

export const metadata = { title: "Planifica tu Visita | mires" };

export default async function SoyNuevoPage() {
  const supabase = await createClient();
  const { data: sedes } = await supabase.from("sedes").select("id, nombre, horarios, direccion").order("nombre");

  return (
    <div className="min-h-screen bg-eden-cream pt-32 text-eden-black">
      <section className="section-space px-6">
        <div className="site-container max-w-5xl text-center fade-in-up">
          <span className="mb-6 block text-xs font-semibold uppercase tracking-[0.25em] text-eden-black/70">Bienvenido a casa</span>
          <h1 className="page-title mb-8">Nos alegra <br /> que estés aquí.</h1>
          <p className="page-description mx-auto font-light text-eden-muted">
            Queremos que te sientas en familia desde el momento en que cruzas la puerta. Prepara tu visita este domingo.
          </p>
        </div>
      </section>

      <section className="section-space border-t border-eden-stone bg-eden-white">
        <div className="site-container">
          <div className="grid grid-cols-1 gap-20 lg:grid-cols-2">
            <section aria-labelledby="nuestras-reuniones">
              <h2 id="nuestras-reuniones" className="mb-12 font-serif text-4xl">Nuestras reuniones</h2>
              <div className="space-y-12">
                {sedes?.map((sede) => (
                  <article key={sede.id} className="border-b border-eden-stone pb-8">
                    <h3 className="mb-4 text-xl font-medium tracking-wide">{sede.nombre}</h3>
                    <div className="space-y-3 text-sm font-light text-eden-muted">
                      <p className="flex items-center gap-3"><Clock aria-hidden="true" size={16} className="text-eden-black" />{sede.horarios || "Horario por confirmar"}</p>
                      <p className="flex items-start gap-3"><MapPin aria-hidden="true" size={16} className="mt-1 shrink-0 text-eden-black" /><span>{sede.direccion || "Dirección por confirmar"}</span></p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <div>
              <FormularioVisita sedes={sedes ?? []} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
