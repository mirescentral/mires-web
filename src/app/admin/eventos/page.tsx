import Link from "next/link";
import { CalendarIcon, PlusCircle } from "lucide-react";
import { createClient } from "@/utils/supabase/server";
import { formatChileDateTime } from "@/utils/date/chile";
import { crearEvento, eliminarEvento } from "./actions";
import BotonEliminarEvento from "./BotonEliminarEvento";

export const metadata = {
  title: "Gestión de Eventos | Admin mires",
};

export default async function AdminEventosPage({
  searchParams,
}: {
  searchParams: Promise<{ success?: string; error?: string }>;
}) {
  const supabase = await createClient();
  const params = await searchParams;

  const [{ data: eventos }, { data: sedes }] = await Promise.all([
    supabase
      .from("eventos")
      .select("*, sedes(nombre)")
      .gte("fecha", new Date().toISOString())
      .order("fecha", { ascending: true }),
    supabase.from("sedes").select("id, nombre").order("nombre"),
  ]);

  return (
    <div className="mx-auto max-w-6xl p-8 font-sans md:p-12">
      <header className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="flex items-center gap-3 font-serif text-3xl font-bold text-gray-950">
            <CalendarIcon aria-hidden="true" className="text-[#E8863A]" />
            Cartelera de Eventos
          </h1>
          <p className="mt-2 text-gray-600">
            Agrega o elimina actividades. Los cambios se reflejarán inmediatamente en la sección Eventos.
          </p>
        </div>
        <Link
          href="/admin"
          className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-500 transition-colors hover:text-[#1A2E4A]"
        >
          Volver al inicio
        </Link>
      </header>

      {params.success && (
        <p role="status" className="mb-8 rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-700">
          ✓ La operación se completó correctamente.
        </p>
      )}

      {params.error && (
        <p role="alert" className="mb-8 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
          No fue posible completar la operación. Revisa los datos e intenta nuevamente.
        </p>
      )}

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <div className="sticky top-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <h2 className="mb-6 flex items-center gap-2 font-serif text-xl font-bold text-[#1A2E4A]">
              <PlusCircle aria-hidden="true" size={20} className="text-[#E8863A]" />
              Nuevo evento
            </h2>

            <form action={crearEvento} className="space-y-4">
              <div>
                <label htmlFor="evento-titulo" className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-500">
                  Título del evento
                </label>
                <input
                  id="evento-titulo"
                  type="text"
                  name="titulo"
                  maxLength={160}
                  required
                  placeholder="Ej: Noche de Adoración"
                  className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none transition-all focus:border-transparent focus:ring-2 focus:ring-[#E8863A]"
                />
              </div>

              <div>
                <label htmlFor="evento-fecha" className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-500">
                  Fecha y hora
                </label>
                <input
                  id="evento-fecha"
                  type="datetime-local"
                  name="fecha"
                  required
                  className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none transition-all focus:border-transparent focus:ring-2 focus:ring-[#E8863A]"
                />
                <p className="mt-2 text-xs text-gray-500">La hora se guardará usando la zona horaria de Chile.</p>
              </div>

              <div>
                <label htmlFor="evento-sede" className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-500">
                  Sede
                </label>
                <select
                  id="evento-sede"
                  name="sede_id"
                  className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#E8863A]"
                >
                  <option value="">Selecciona una sede...</option>
                  {sedes?.map((sede) => (
                    <option key={sede.id} value={sede.id}>
                      {sede.nombre}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="evento-registro" className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-500">
                  Enlace de registro (opcional)
                </label>
                <input
                  id="evento-registro"
                  type="url"
                  name="registro_url"
                  placeholder="https://forms.gle/..."
                  className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none transition-all focus:border-transparent focus:ring-2 focus:ring-[#E8863A]"
                />
              </div>

              <button type="submit" className="mt-2 w-full rounded-xl bg-[#1A2E4A] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0f1d30]">
                Publicar evento
              </button>
            </form>
          </div>
        </div>

        <section className="space-y-4 lg:col-span-2" aria-labelledby="eventos-activos">
          <h2 id="eventos-activos" className="mb-4 font-serif text-xl font-bold text-[#1A2E4A]">
            Eventos activos
          </h2>

          {!eventos?.length ? (
            <div className="rounded-2xl border border-gray-100 bg-white p-10 text-center text-sm text-gray-500">
              No hay eventos futuros programados.
            </div>
          ) : (
            <ul className="space-y-4">
              {eventos.map((evento) => {
                const nombreSede = Array.isArray(evento.sedes)
                  ? evento.sedes[0]?.nombre
                  : evento.sedes?.nombre;

                return (
                  <li key={evento.id} className="flex flex-col justify-between gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{evento.titulo}</h3>
                      <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-gray-500">
                        <time dateTime={evento.fecha} className="rounded-md bg-gray-100 px-2 py-1">
                          {formatChileDateTime(evento.fecha)}
                        </time>
                        {nombreSede && <span className="rounded-md bg-blue-50 px-2 py-1 text-blue-700">{nombreSede}</span>}
                      </div>
                    </div>
                    <form action={eliminarEvento}>
                      <input type="hidden" name="id" value={evento.id} />
                      <BotonEliminarEvento titulo={evento.titulo} />
                    </form>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
