import { ArrowRight, Calendar } from "lucide-react";
import { createClient } from "@/utils/supabase/server";
import { formatChileDateTime } from "@/utils/date/chile";

export const metadata = { title: "Eventos | mires" };

type SedeRelation = { nombre?: string | null } | { nombre?: string | null }[] | null;

export default async function EventosPage() {
  const supabase = await createClient();
  const { data: eventos } = await supabase
    .from("eventos")
    .select("*, sedes(nombre)")
    .gte("fecha", new Date().toISOString())
    .order("fecha", { ascending: true });

  return (
    <div className="min-h-screen bg-eden-black pt-24 text-eden-white md:pt-32">
      <section className="section-space border-b border-eden-white/10 px-6">
        <div className="site-container max-w-4xl text-center fade-in-up">
          <span className="mb-6 block text-xs font-semibold uppercase tracking-[0.25em] text-eden-stone/60">Cartelera</span>
          <h1 className="page-title mb-8">Lo que está <br className="hidden md:block" /> pasando.</h1>
          <p className="page-description mx-auto font-light text-eden-stone/80">
            Mantente al día con nuestras próximas actividades, reuniones y eventos especiales.
          </p>
        </div>
      </section>

      <section className="section-space">
        <div className="site-container max-w-5xl">
          {!eventos?.length ? (
            <div className="border border-eden-white/10 py-20 text-center">
              <p className="text-sm font-light uppercase tracking-widest text-eden-stone/60">No hay eventos próximos programados.</p>
            </div>
          ) : (
            <ul className="flex flex-col">
              {eventos.map((evento) => {
                const sedeData = evento.sedes as SedeRelation;
                const nombreSede = Array.isArray(sedeData) ? sedeData[0]?.nombre : sedeData?.nombre;

                return (
                  <li
                    key={evento.id}
                    className="group flex flex-col justify-between gap-6 border-b border-eden-white/10 px-6 py-10 transition-colors hover:bg-eden-white/5 md:flex-row md:items-center"
                  >
                    <div>
                      <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-eden-stone/60">
                        <Calendar aria-hidden="true" size={14} />
                        <time dateTime={evento.fecha}>{formatChileDateTime(evento.fecha)}</time>
                      </p>
                      <h2 className="font-serif text-3xl text-eden-white md:text-4xl">{evento.titulo}</h2>
                      {nombreSede && <p className="mt-3 font-light text-eden-stone">{nombreSede}</p>}
                    </div>

                    {evento.registro_url && (
                      <a
                        href={evento.registro_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-3 rounded-full border border-eden-white/30 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-eden-white transition-colors hover:text-eden-stone"
                      >
                        Registrarse
                        <ArrowRight aria-hidden="true" size={14} />
                        <span className="sr-only">Se abre en una pestaña nueva</span>
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
