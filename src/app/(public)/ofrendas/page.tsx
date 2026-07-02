import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "Dar | mires",
  description: "Tu generosidad transforma vidas.",
};

export default function OfrendasPage() {
  const webpayUrl = process.env.NEXT_PUBLIC_WEBPAY_URL;

  return (
    <div className="min-h-screen bg-eden-black pt-32 text-eden-white">
      <section className="section-space border-b border-eden-white/10 px-6">
        <div className="site-container max-w-4xl text-center fade-in-up">
          <span className="mb-6 block text-xs font-semibold uppercase tracking-[0.25em] text-eden-stone/60">Adoración</span>
          <h1 className="page-title mb-8">El acto <br className="hidden md:block" /> de dar.</h1>
          <p className="page-description mx-auto font-light text-eden-stone/80">
            Creemos que dar es una respuesta natural de gratitud. Tus aportes sostienen la misión de la iglesia y nos permiten seguir extendiendo el mensaje de Jesús.
          </p>
        </div>
      </section>

      <section className="section-space">
        <div className="site-container max-w-6xl">
          <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
            <section className="border border-eden-white/10 bg-transparent p-10 md:p-16" aria-labelledby="transferencia-bancaria">
              <h2 id="transferencia-bancaria" className="mb-8 font-serif text-4xl">Transferencia bancaria</h2>
              <dl className="space-y-4 text-sm font-light tracking-wide text-eden-stone">
                {[
                  ["Banco", "Banco de Chile"],
                  ["Tipo", "Cuenta Corriente"],
                  ["Número", "1694401205"],
                  ["RUT", "65.083.328-7"],
                  ["Email", "transferencias@mires.cl"],
                ].map(([label, value], index) => (
                  <div key={label} className={`flex justify-between pb-3 ${index < 4 ? "border-b border-eden-white/10" : "pt-2"}`}>
                    <dt className="text-xs font-semibold uppercase tracking-widest text-eden-stone/60">{label}</dt>
                    <dd className={label === "Número" ? "font-medium text-eden-white" : ""}>{value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="flex flex-col justify-between border border-eden-white/10 p-10 md:p-16" aria-labelledby="dar-en-linea">
              <div>
                <h2 id="dar-en-linea" className="mb-6 font-serif text-4xl">Dar en línea</h2>
                <p className="mb-10 font-light leading-relaxed text-eden-stone/80">
                  Realiza tus aportes de manera rápida y segura utilizando tarjetas de crédito o débito a través de nuestro portal de Webpay.
                </p>
              </div>

              {webpayUrl ? (
                <a
                  href={webpayUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-between bg-eden-white px-8 py-5 text-xs font-semibold uppercase tracking-[0.2em] text-eden-black transition-colors hover:bg-eden-stone"
                >
                  Ir a Webpay
                  <ArrowRight aria-hidden="true" size={16} />
                  <span className="sr-only">Se abre en una pestaña nueva</span>
                </a>
              ) : (
                <p role="status" className="border border-eden-white/20 p-5 text-sm text-eden-stone">
                  El portal de pago en línea estará disponible próximamente.
                </p>
              )}
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}
