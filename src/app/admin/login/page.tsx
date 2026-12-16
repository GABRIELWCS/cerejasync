"use client";

import { useActionState } from "react";
import { login } from "./actions";

export default function LoginPage() {
  const [state, formAction] = useActionState(login, null);

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <h1 className="mb-8 text-center text-3xl font-bold">
          Login Administrativo
        </h1>

        <form action={formAction} className="space-y-5">
          <div>
            <label className="mb-2 block font-medium">
              E-mail
            </label>

            <input
              name="email"
              type="email"
              placeholder="admin@mrvalle.com.br"
              className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-red-600"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Senha
            </label>

            <input
              name="password"
              type="password"
              placeholder="********"
              className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-red-600"
            />
          </div>

           {state?.message && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">
              {state.message}
           </div>
          )}

          <button
            type="submit"
            className="w-full rounded-lg bg-red-600 py-3 font-semibold text-white transition hover:bg-red-700"
          >
            Entrar
          </button>
        </form>
      </div>
    </main>
  );
}