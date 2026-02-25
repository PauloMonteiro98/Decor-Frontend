"use client";

import { api } from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { useEffect, useState } from "react";
import { Trash2, ShoppingBag } from "lucide-react";
import Link from "next/link";

interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  category: string;
}

const CATEGORIES = ["Todos", "Sala", "Quarto", "Cozinha", "Banheiro", "Iluminação"];

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<any[]>([]);
  const [activeCategory, setActiveCategory] = useState("Todos");

  const { user, signOut } = useAuth();
  const { addToCart, cartCount } = useCart();

  useEffect(() => {
    api.get("/products").then((res) => {
      setProducts(res.data);
      setFilteredProducts(res.data);
    });
  }, []);

  useEffect(() => {
    if (activeCategory === "Todos") {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(p => p.category === activeCategory);
      setFilteredProducts(filtered);
    }
  }, [activeCategory, products]);

  async function handleDelete(id: string) {
    if (!confirm("Deseja realmente remover este item de decoração?")) return;

    try {
      await api.delete(`/products/${id}`);

      setProducts(products.filter((p) => p.id !== id));
      setFilteredProducts(filteredProducts.filter((p) => p.id !== id));

      alert("Produto removido com sucesso!");
    } catch (error) {
      alert("Erro ao tentar excluir o produto.");
    }
  }
  return (
    <main className="min-h-screen bg-white">
      <nav className="border-b border-gray-100 py-6 px-8 flex justify-between items-center">
        <Link href="/">
          <h1 className="text-2xl font-light tracking-tighter uppercase cursor-pointer">
            Decor<span className="font-bold">App</span>
          </h1>
        </Link>

        <div className="flex items-center gap-8">
          <Link href="/cart" className="relative group">
            <ShoppingBag
              size={20}
              className="text-gray-900 group-hover:text-gray-500 transition-colors"
            />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </Link>

          <div className="flex items-center gap-6 border-l border-gray-100 pl-8">
            {user ? (
              <>
                {user.role === "ADMIN" && (
                  <Link
                    href="/admin"
                    className="text-[10px] uppercase tracking-widest font-bold bg-gray-100 px-3 py-1 rounded-sm hover:bg-black hover:text-white transition-all"
                  >
                    Painel Admin
                  </Link>
                )}

                <span className="text-sm text-gray-500 font-medium italic">
                  Olá, {user.name}
                </span>

                <button
                  onClick={signOut}
                  className="text-xs uppercase tracking-widest hover:text-red-500 transition-colors font-bold"
                >
                  Sair
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className="text-xs uppercase tracking-widest font-bold border-b border-black pb-1"
              >
                Entrar
              </Link>
            )}
          </div>
        </div>
      </nav>
      <section className="px-8 pt-12 pb-6 border-b border-gray-50">
        <div className="flex flex-wrap gap-8 justify-center">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-[10px] uppercase tracking-[0.2em] font-bold pb-2 transition-all ${
                activeCategory === cat 
                ? "border-b-2 border-black text-black" 
                : "text-gray-400 hover:text-gray-600"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      <section className="py-12 px-8 bg-[#f9f9f9] text-center">
        <h2 className="text-3xl font-serif italic text-gray-800">
          {activeCategory === "Todos" ? "Produtos para seu ambiente" : `Especiais para ${activeCategory}`}
        </h2>
      </section>

      {filteredProducts.length === 0 && (
        <div className="text-center py-20 text-gray-400 font-light uppercase tracking-widest">
          Nenhum item cadastrado em {activeCategory} ainda.
        </div>
      )}

      <div className="max-w-7xl mx-auto p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {filteredProducts.map((product) => (
          <div key={product.id} className="group cursor-pointer relative">
            <Link href={`/product/${product.id}`} className="cursor-pointer">
              <div className="aspect-[3/4] overflow-hidden bg-gray-100 mb-4 relative">
                {product.imageUrl ? (
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    Sem imagem
                  </div>
                )}
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      addToCart(product);
                    }}
                    className="bg-black text-white p-3 text-xs uppercase font-bold hover:bg-gray-800 transition-colors"
                  >
                    Adicionar ao Carrinho
                  </button>
                </div>
              </div>
            </Link>
            {user?.role === "ADMIN" && (
              <button
                onClick={(e) => {
                  e.preventDefault();
                  handleDelete(product.id);
                }}
                className="absolute top-2 right-2 z-20 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors shadow-lg"
                title="Excluir item"
              >
                <Trash2 size={16} />
              </button>
            )}
            <Link href={`/product/${product.id}`} className="cursor-pointer">
              <h3 className="text-gray-900 font-medium group-hover:underline">
                {product.name}
              </h3>
              <p className="text-gray-500 text-sm">{product.category}</p>
              <p className="mt-2 font-bold text-gray-900">
                {new Intl.NumberFormat("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                }).format(product.price)}
              </p>
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}
