import { requireAdmin } from "@/utils/auth/admin";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAdmin();

  return (
    <>
      <a
        href="#contenido-admin"
        className="fixed left-4 top-4 z-[100] -translate-y-24 bg-eden-black px-5 py-3 text-sm font-semibold text-eden-white transition-transform focus:translate-y-0"
      >
        Saltar al contenido
      </a>
      <div id="contenido-admin" tabIndex={-1} className="min-h-screen bg-eden-cream outline-none">
        {children}
      </div>
    </>
  );
}
