import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-eden-stone/10 bg-eden-black py-24 text-eden-white md:py-32">
      <div className="site-container">
        <div className="mb-24 flex flex-col items-start justify-between gap-16 md:flex-row">
          <div className="max-w-md">
            <p
              className="mb-6 text-5xl font-bold lowercase tracking-tighter"
              aria-label="Mires"
              style={{
                fontFamily:
                  '"Helvetica Now Display", "Helvetica Neue", Helvetica, Arial, sans-serif',
              }}
            >
              mires.
            </p>
            <p className="text-base font-light leading-relaxed text-eden-stone/70">
              Amamos ver a las personas restauradas por el amor y la gracia de Jesús.
            </p>
          </div>

          <nav
            aria-label="Enlaces del pie de página"
            className="flex flex-col gap-12 text-xs font-semibold uppercase tracking-[0.2em] sm:flex-row sm:gap-24"
          >
            <div className="flex flex-col gap-6">
              <Link href="/soy-nuevo" className="text-eden-stone transition-colors hover:text-eden-white">
                Planifica tu visita
              </Link>
              <Link href="/ministerios" className="text-eden-stone transition-colors hover:text-eden-white">
                Ministerios
              </Link>
              <Link href="/eventos" className="text-eden-stone transition-colors hover:text-eden-white">
                Eventos
              </Link>
            </div>
            <div className="flex flex-col gap-6">
              <Link href="/sermones" className="text-eden-stone transition-colors hover:text-eden-white">
                Mensajes
              </Link>
              <Link href="/ofrendas" className="text-eden-stone transition-colors hover:text-eden-white">
                Dar
              </Link>
              <Link href="/contacto" className="text-eden-stone transition-colors hover:text-eden-white">
                Contacto
              </Link>
            </div>
          </nav>
        </div>

        <div className="flex flex-col items-center justify-between gap-6 border-t border-eden-white/10 pt-8 text-xs uppercase tracking-widest text-eden-stone/60 md:flex-row">
          <p>© {new Date().getFullYear()} Ministerio Restauración. Todos los derechos reservados.</p>
          <div className="flex flex-wrap justify-center gap-8">
            <a href="https://instagram.com/mirescentral" target="_blank" rel="noopener noreferrer" className="hover:text-eden-white">
              Instagram<span className="sr-only">, se abre en una pestaña nueva</span>
            </a>
            <a href="https://youtube.com/@miresCentral" target="_blank" rel="noopener noreferrer" className="hover:text-eden-white">
              YouTube<span className="sr-only">, se abre en una pestaña nueva</span>
            </a>
            <Link href="/admin" className="hover:text-eden-white">
              Acceso equipo
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
