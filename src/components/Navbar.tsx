"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const enlaces = [
  { href: "/soy-nuevo", label: "Visítanos" },
  { href: "/ministerios", label: "Ministerios" },
  { href: "/eventos", label: "Eventos" },
  { href: "/sermones", label: "Mensajes" },
  { href: "/ofrendas", label: "Dar" },
  { href: "/contacto", label: "Contacto" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    requestAnimationFrame(() => firstMobileLinkRef.current?.focus());

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const isHome = pathname === "/";
  const isTransparent = isHome && !scrolled && !isOpen;
  const esRutaActiva = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${
        isTransparent
          ? "bg-gradient-to-b from-eden-black/70 to-transparent py-7 text-eden-white"
          : "border-b border-eden-stone/40 bg-eden-cream/95 py-4 text-eden-black backdrop-blur-md"
      }`}
    >
      <div className="site-container flex items-center justify-between">
        <Link
          href="/"
          aria-label="Mires, ir al inicio"
          className="select-none text-3xl font-bold lowercase tracking-tighter"
          style={{
            fontFamily:
              '"Helvetica Now Display", "Helvetica Neue", Helvetica, Arial, sans-serif',
          }}
        >
          mires.
        </Link>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-10 text-xs font-semibold uppercase tracking-[0.2em] lg:flex"
        >
          {enlaces.map((enlace) => (
            <Link
              key={enlace.href}
              href={enlace.href}
              aria-current={esRutaActiva(enlace.href) ? "page" : undefined}
              className={`border-b pb-1 transition-opacity ${
                esRutaActiva(enlace.href)
                  ? "border-current"
                  : "border-transparent hover:opacity-60"
              }`}
            >
              {enlace.label}
            </Link>
          ))}
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          aria-expanded={isOpen}
          aria-controls="menu-principal-mobile"
          aria-label={
            isOpen
              ? "Cerrar menú de navegación"
              : "Abrir menú de navegación"
          }
          className="p-2 lg:hidden"
          onClick={() => setIsOpen((estado) => !estado)}
        >
          {isOpen ? (
            <X aria-hidden="true" size={26} strokeWidth={1.5} />
          ) : (
            <Menu aria-hidden="true" size={26} strokeWidth={1.5} />
          )}
        </button>
      </div>

      {isOpen && (
        <nav
          id="menu-principal-mobile"
          aria-label="Navegación móvil"
          className="absolute left-0 top-full flex w-full flex-col gap-2 border-t border-eden-stone bg-eden-cream p-6 text-sm font-semibold uppercase tracking-widest text-eden-black shadow-xl lg:hidden"
        >
          {enlaces.map((enlace, index) => (
            <Link
              key={enlace.href}
              ref={index === 0 ? firstMobileLinkRef : undefined}
              href={enlace.href}
              aria-current={esRutaActiva(enlace.href) ? "page" : undefined}
              onClick={() => setIsOpen(false)}
              className="border-b border-eden-stone/50 px-2 py-4"
            >
              {enlace.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
