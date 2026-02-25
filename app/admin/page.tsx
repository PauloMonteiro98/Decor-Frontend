'use client';

import { useState } from 'react';
import { api } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';

export default function AdminPage() {
  const { user, isAuthenticated } = useAuth();
  const router = useRouter();
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    stock: '',
    imageUrl: ''
  });

  const [message, setMessage] = useState({ type: '', text: '' });

  if (!isAuthenticated || user?.role !== 'ADMIN') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <p className="text-gray-500 font-serif italic mb-4">
          Esta área é restrita para curadores da DecorApp.
        </p>
        <button 
          onClick={() => router.push('/')}
          className="text-xs uppercase tracking-widest font-bold border-b border-black"
        >
          Voltar para a Home
        </button>
      </div>
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage({ type: '', text: '' });

    try {
      const payload = {
        ...formData,
        price: Number(formData.price),
        stock: Number(formData.stock) || 0
      };

      await api.post('/products', payload);
      
      setMessage({ type: 'success', text: 'Produto cadastrado com sucesso! 🛋️' });
      setFormData({ name: '', description: '', price: '', category: '', stock: '', imageUrl: '' });
    } catch (error: any) {
      setMessage({ type: 'error', text: 'Erro ao cadastrar: ' + (error.response?.data?.error || 'Erro interno') });
    }
  }

  return (
    <div className="min-h-screen bg-[#f8f8f8] p-8">
      <div className="max-w-3xl mx-auto bg-white shadow-sm border border-gray-200 p-10">
        <header className="mb-10 border-b border-gray-100 pb-6">
          <h1 className="text-3xl font-light uppercase tracking-tighter">
            Gerenciamento de <span className="font-bold">Estoque</span>
          </h1>
          <p className="text-gray-400 text-sm mt-1">Bem-vindo, Curador {user?.name}.</p>
        </header>

        {message.text && (
          <div className={`p-4 mb-8 text-sm font-medium ${
            message.type === 'success' ? 'bg-green-50 text-green-700 border-l-4 border-green-500' : 'bg-red-50 text-red-700 border-l-4 border-red-500'
          }`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-8">
          <div className="col-span-2">
            <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-2">Nome do Item</label>
            <input 
              required
              className="w-full border-b border-gray-200 py-3 outline-none focus:border-black transition-colors text-lg"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
              placeholder="Ex: Luminária Pendente Cobre"
            />
          </div>

          <div className="col-span-2">
            <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-2">Descrição Detalhada</label>
            <textarea 
              required
              className="w-full border border-gray-100 p-4 outline-none focus:border-black h-32 bg-gray-50 resize-none"
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
              placeholder="Descreva os materiais, dimensões e estilo..."
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-2">Preço (R$)</label>
            <input 
              required
              type="number"
              step="0.01"
              className="w-full border-b border-gray-200 py-3 outline-none focus:border-black"
              value={formData.price}
              onChange={e => setFormData({...formData, price: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-2">Categoria</label>
            <select 
              required
              className="w-full border-b border-gray-200 py-3 outline-none focus:border-black bg-white"
              value={formData.category}
              onChange={e => setFormData({...formData, category: e.target.value})}
            >
              <option value="">Selecione...</option>
              <option value="Quarto">Quarto</option>
              <option value="Cozinha">Cozinha</option>
              <option value="Sala">Sala</option>
              <option value="Banheiro">Banheiro</option>
              <option value="Iluminação">Iluminação</option>
            </select>
          </div>

          <div className="col-span-2">
            <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-2">Link da Imagem (URL)</label>
            <input 
              className="w-full border-b border-gray-200 py-3 outline-none focus:border-black font-mono text-sm"
              value={formData.imageUrl}
              onChange={e => setFormData({...formData, imageUrl: e.target.value})}
              placeholder="https://images.unsplash.com/photo..."
            />
          </div>

          <button 
            type="submit"
            className="col-span-2 bg-black text-white p-5 font-bold uppercase tracking-[0.2em] text-sm hover:bg-gray-800 transition-all shadow-lg active:scale-[0.98]"
          >
            Publicar no Catálogo
          </button>
        </form>
      </div>
    // codigo para retornar para o home
    <div className="mt-8 text-center">
      <a href="/" className="text-sm text-blue-500 hover:underline">Voltar para a página inicial</a>
    </div>
    </div>
  );
}