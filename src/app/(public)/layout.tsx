import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#contenido-principal"
        className="fixed left-4 top-4 z-[100] -translate-y-24 bg-eden-black px-5 py-3 text-sm font-semibold text-eden-white transition-transform focus:translate-y-0"
      >
        Saltar al contenido
      </a>

      <Navbar />

      <main id="contenido-principal" tabIndex={-1} className="flex-grow outline-none">
        {children}
      </main>

      <Footer />
    </div>
  );
}
