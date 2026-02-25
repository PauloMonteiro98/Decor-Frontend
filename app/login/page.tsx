"use client";

import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { signIn } = useAuth();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await signIn({ email, password });
    } catch (error) {
      alert("Erro ao acessar. Verifique suas credenciais.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#f4f4f4] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white shadow-2xl rounded-sm p-8 border-t-4 border-black">
        <header className="mb-10 text-center">
          <h1 className="text-3xl font-light tracking-widest uppercase text-gray-900">
            Decor<span className="font-bold">App</span>
          </h1>
          <p className="text-gray-500 text-sm mt-2 font-serif italic">
            Acesse para transformar seu espaço
          </p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs uppercase tracking-wider text-gray-700 font-semibold mb-2">
              E-mail
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:border-black focus:bg-white outline-none transition-all text-gray-900"
              placeholder="seu@email.com"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-gray-700 font-semibold mb-2">
              Senha
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:border-black focus:bg-white outline-none transition-all text-gray-900"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-4 px-4 uppercase tracking-widest text-sm font-bold hover:bg-gray-800 transition-colors disabled:bg-gray-400"
          >
            {loading ? "Carregando..." : "Entrar"}
          </button>
        </form>

        <footer className="mt-8 text-center border-t border-gray-100 pt-6">
          <p className="text-gray-600 text-sm">
            Novo por aqui?{" "}
            <Link
              href="/register"
              className="text-black font-bold hover:underline"
            >
              Crie uma conta
            </Link>
          </p>
        </footer>
      </div>
    </div>
  );
}
