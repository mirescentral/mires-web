import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Baby,
  BookOpen,
  Coffee,
  HandHeart,
  Heart,
  HelpCircle,
  Music,
  Users,
  type LucideIcon,
} from "lucide-react";
import { createClient } from "@/utils/supabase/server";

export const metadata = { title: "Ministerios | mires" };

const iconos: Record<string, LucideIcon> = {
  Heart,
  Users,
  Music,
  BookOpen,
  Baby,
  HandHeart,
  Coffee,
};

const rutasMinisterios: Record<string, string> = {
  "mires kids": "/mires-kids",
  "nuevos hijos": "/nuevos-hijos",
  "punto de encuentro": "/punto-encuentro",
  "vive mujer": "/vive-mujer",
  "escuela de alabanza": "/escuela-alabanza",
  "fundación próximo": "/fundacion-proximo",
  "fundacion proximo": "/fundacion-proximo",
};

export default async function MinisteriosPage() {
  const supabase = await createClient();
  const { data: ministerios } = await supabase.from("ministerios").select("*").order("nombre", { ascending: true });
  const {
    data: { publicUrl },
  } = supabase.storage.from("recursos_web").getPublicUrl("bg-ministerios.png");

  return (
    <div className="min-h-screen bg-eden-cream pb-24 pt-32 text-eden-black">
      <div className="site-container">
        <header className="relative mb-20 overflow-hidden border border-eden-stone/50 bg-[#EDEAE2] p-12 md:p-20">
          <div className="pointer-events-none absolute inset-0 z-0 select-none">
            <Image src={publicUrl} alt="" fill sizes="(max-width: 1280px) 100vw, 1280px" className="object-cover opacity-25 mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#EDEAE2]/95 via-[#EDEAE2]/70 to-transparent" />
          </div>

          <div className="relative z-10 max-w-3xl">
            <span className="mb-4 block text-xs font-bold uppercase tracking-[0.25em] text-eden-black/70">Comunidad activa</span>
            <h1 className="page-title mb-6">Nuestros <br /> ministerios.</h1>
            <p className="page-description max-w-xl font-light text-eden-muted">
              Hay un lugar preparado para ti y tu familia. Descubre cómo puedes conectarte, crecer espiritualmente y servir al prójimo.
            </p>
          </div>
        </header>

        <ul className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {ministerios?.map((ministerio) => {
            const Icono = iconos[ministerio.icono] ?? HelpCircle;
            const ruta = rutasMinisterios[ministerio.nombre.trim().toLowerCase()];
            const cardContent = (
              <>
                <div>
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-eden-stone/40 bg-eden-cream text-eden-black">
                    <Icono aria-hidden="true" size={22} strokeWidth={1.5} />
                  </div>
                  <h2 className="mb-3 font-serif text-2xl tracking-tight text-eden-black">{ministerio.nombre}</h2>
                  <p className="text-sm font-light leading-relaxed text-eden-muted">{ministerio.descripcion_corta}</p>
                </div>
                <span className="mt-8 flex items-center justify-between border-t border-eden-stone/20 pt-5 text-xs font-bold uppercase tracking-widest text-eden-black">
                  {ruta ? "Saber más" : "Información próximamente"}
                  {ruta && <ArrowRight aria-hidden="true" size={14} className="transition-transform duration-300 group-hover:translate-x-1.5" />}
                </span>
              </>
            );

            return (
              <li key={ministerio.id}>
                {ruta ? (
                  <Link
                    href={ruta}
                    aria-label={`Conocer más sobre ${ministerio.nombre}`}
                    className="group flex h-full flex-col justify-between border border-eden-stone/50 bg-eden-white p-8 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-eden-black hover:shadow-sm focus-visible:-translate-y-1 focus-visible:border-eden-black"
                  >
                    {cardContent}
                  </Link>
                ) : (
                  <article className="flex h-full flex-col justify-between border border-eden-stone/50 bg-eden-white p-8">
                    {cardContent}
                  </article>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
