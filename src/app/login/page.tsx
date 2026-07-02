import Image from "next/image";
import { Lock } from "lucide-react";
import logomires from "@/app/logo-mires.png";
import { login } from "./actions";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#F5F0E8] p-4">
      <div className="w-full max-w-md rounded-3xl border border-gray-100 bg-white p-10 shadow-lg">
        <div className="mb-8 flex justify-center">
          <Image src={logomires} alt="Mires" width={150} height={50} className="object-contain" priority />
        </div>

        <div className="mb-8 text-center">
          <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-[#1A2E4A]">
            <Lock aria-hidden="true" size={24} />
          </div>
          <h1 className="font-serif text-2xl font-bold text-[#1A2E4A]">Acceso administrativo</h1>
          <p className="mt-2 text-sm text-gray-500">Ingresa tus credenciales autorizadas.</p>
        </div>

        <form action={login} className="space-y-6">
          <div>
            <label htmlFor="login-email" className="mb-2 block text-sm font-semibold text-gray-700">
              Correo electrónico
            </label>
            <input
              id="login-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition-all focus:border-transparent focus:ring-2 focus:ring-[#E8863A]"
              placeholder="admin@mires.cl"
            />
          </div>

          <div>
            <label htmlFor="login-password" className="mb-2 block text-sm font-semibold text-gray-700">
              Contraseña
            </label>
            <input
              id="login-password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition-all focus:border-transparent focus:ring-2 focus:ring-[#E8863A]"
              placeholder="••••••••"
            />
          </div>

          {params.error && (
            <p role="alert" className="rounded-lg bg-red-50 py-2 text-center text-sm font-medium text-red-600">
              Correo o contraseña incorrectos.
            </p>
          )}

          <button type="submit" className="w-full rounded-xl bg-[#1A2E4A] py-4 font-semibold text-white transition-colors hover:bg-[#0f1d30]">
            Iniciar sesión
          </button>
        </form>
      </div>
    </main>
  );
}
