"use client";

import { useCart } from "@/contexts/CartContext";
import { Trash2, Plus, Minus, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function CartPage() {
  const { cart, removeFromCart, addToCart, cartTotal, cartCount } = useCart();
  const handleDecrease = (item: any) => {
    removeFromCart(item.id);
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white p-4">
        <h2 className="text-2xl font-light uppercase tracking-widest mb-6">
          Seu carrinho está vazio
        </h2>
        <Link
          href="/"
          className="text-xs font-bold uppercase border-b-2 border-black pb-1 hover:text-gray-500 hover:border-gray-500 transition-all"
        >
          Voltar para a home
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-white p-8 md:p-16">
      <div className="max-w-6xl mx-auto">
        <header className="flex justify-between items-end mb-12 border-b border-gray-100 pb-8">
          <div>
            <Link
              href="/"
              className="flex items-center gap-2 text-gray-400 hover:text-black transition-colors mb-4 text-xs uppercase tracking-widest font-bold"
            >
              <ArrowLeft size={14} /> Continuar comprando
            </Link>
            <h1 className="text-4xl font-light uppercase tracking-tighter">
              Sua <span className="font-bold">Sacola</span>
            </h1>
          </div>
          <p className="text-gray-400 text-sm uppercase tracking-widest">
            {cartCount} itens
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-8">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex gap-6 border-b border-gray-50 pb-8 items-center"
              >
                <div className="w-24 h-32 bg-gray-100 overflow-hidden flex-shrink-0">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1">
                  <h3 className="uppercase font-medium text-gray-900 tracking-tight">
                    {item.name}
                  </h3>
                  <p className="text-sm text-gray-400 mb-4">
                    Quantidade: {item.quantity}
                  </p>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-[10px] uppercase tracking-widest font-bold text-red-500 hover:text-red-700 transition-colors flex items-center gap-1"
                  >
                    <Trash2 size={12} /> Remover
                  </button>
                </div>

                <div className="text-right">
                  <p className="font-bold text-gray-900">
                    {new Intl.NumberFormat("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    }).format(item.price * item.quantity)}
                  </p>
                  <p className="text-[10px] text-gray-400">
                    un:{" "}
                    {new Intl.NumberFormat("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    }).format(item.price)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-[#f9f9f9] p-8 h-fit sticky top-8">
            <h2 className="text-xs uppercase tracking-[0.3em] font-bold mb-8 text-gray-400">
              Resumo do Pedido
            </h2>

            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-medium">
                  {new Intl.NumberFormat("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  }).format(cartTotal)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Frete</span>
                <span className="text-green-600 font-bold uppercase text-[10px] tracking-widest">
                  Grátis
                </span>
              </div>
              <div className="border-t border-gray-200 pt-4 flex justify-between items-end">
                <span className="text-lg uppercase font-light tracking-tighter">
                  Total
                </span>
                <span className="text-2xl font-bold">
                  {new Intl.NumberFormat("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  }).format(cartTotal)}
                </span>
              </div>
            </div>

            <button
              onClick={() => alert("Integração com checkout em breve!")}
              className="w-full bg-black text-white p-5 font-bold uppercase tracking-widest text-sm hover:bg-gray-800 transition-all active:scale-[0.98] shadow-xl"
            >
              Finalizar Compra
            </button>

            <p className="text-[10px] text-gray-400 mt-6 text-center leading-relaxed">
              Pagamento seguro via Stripe ou Pix.
              <br />
              Devolução gratuita em até 7 dias.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
