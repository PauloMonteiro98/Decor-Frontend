"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { api } from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  stock: number;
}

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    async function loadProduct() {
      try {
        const response = await api.get(`/products/${id}`);
        setProduct(response.data);
      } catch (error) {
        console.error("Erro ao carregar produto", error);
      } finally {
        setLoading(false);
      }
    }

    if (id) loadProduct();
  }, [id]);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center font-light uppercase tracking-widest">
        Carregando detalhes...
      </div>
    );
  if (!product)
    return (
      <div className="min-h-screen flex items-center justify-center">
        Produto não encontrado.
      </div>
    );

  return (
    <main className="min-h-screen bg-white">
      <nav className="p-8">
        <a
          href="/"
          className="text-xs uppercase tracking-widest font-bold border-b border-black pb-1 hover:text-gray-500 hover:border-gray-500 transition-colors"
        >
          ← Voltar para a vitrine
        </a>
      </nav>

      <div className="max-w-6xl mx-auto p-8 grid grid-cols-1 md:grid-cols-2 gap-16">
        <div className="bg-[#f9f9f9] aspect-square overflow-hidden">
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover shadow-sm"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-300">
              Sem imagem disponível
            </div>
          )}
        </div>

        <div className="flex flex-col justify-center">
          <span className="text-xs uppercase tracking-[0.3em] text-gray-400 mb-2">
            {product.category}
          </span>
          <h1 className="text-4xl font-light uppercase tracking-tighter mb-4 text-gray-900 leading-none">
            {product.name}
          </h1>

          <p className="text-2xl font-bold text-gray-900 mb-8">
            {new Intl.NumberFormat("pt-BR", {
              style: "currency",
              currency: "BRL",
            }).format(product.price)}
          </p>

          <div className="border-t border-b border-gray-100 py-8 mb-8">
            <h3 className="text-[10px] uppercase font-bold tracking-widest text-gray-400 mb-3">
              Sobre o item
            </h3>
            <p className="text-gray-600 leading-relaxed font-serif italic text-lg">
              "{product.description}"
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <button className="w-full bg-black text-white p-5 font-bold uppercase tracking-widest text-sm hover:bg-gray-800 transition-all active:scale-[0.98]">
              Adicionar ao Carrinho
            </button>
            <p className="text-[10px] text-center text-gray-400 uppercase tracking-tight">
              {product.stock > 0
                ? `${product.stock} unidades em estoque`
                : "Produto indisponível"}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
