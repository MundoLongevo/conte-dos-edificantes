
import React, { useState, useEffect } from 'react';
import { ContentType, ContentItem } from '../types';

interface Props {
  activeTab: ContentType;
  initialData?: ContentItem | null;
  onClose: () => void;
  onSubmit: (item: ContentItem) => void;
}

const ContentFormModal: React.FC<Props> = ({ activeTab, initialData, onClose, onSubmit }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [url, setUrl] = useState('');

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setDescription(initialData.description);
      setUrl(initialData.url);
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const item: ContentItem = {
      id: initialData?.id || Date.now().toString(),
      type: initialData?.type || activeTab,
      title,
      description,
      url,
      date: initialData?.date || new Date().toLocaleDateString('pt-BR'),
      author: 'Ricardo de Faria Barros'
    };
    onSubmit(item);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center z-[100] p-4 transition-all animate-in fade-in">
      <div className="bg-white w-full max-w-lg rounded-[2rem] p-8 shadow-2xl border border-orange-100 animate-in zoom-in-95 duration-300">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-slate-800">
            {initialData ? 'Editar' : 'Adicionar'} {activeTab}
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">✕</button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Título do Material</label>
            <input 
              required
              autoFocus
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 focus:ring-4 focus:ring-orange-100 focus:border-orange-400 outline-none transition-all"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex: O Poder do Sentido na Longevidade"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Breve Descrição</label>
            <textarea 
              required
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 focus:ring-4 focus:ring-orange-100 focus:border-orange-400 outline-none transition-all h-32 resize-none"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Explique do que se trata este conteúdo..."
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Link Externo (URL)</label>
            <input 
              required
              type="url"
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 focus:ring-4 focus:ring-orange-100 focus:border-orange-400 outline-none transition-all"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://exemplo.com/seu-link"
            />
          </div>
          
          <div className="flex gap-4 pt-4">
            <button 
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-4 rounded-2xl border border-slate-200 text-slate-500 font-bold hover:bg-slate-50 transition-colors"
            >
              Cancelar
            </button>
            <button 
              type="submit"
              className="flex-1 px-6 py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-pink-500 text-white font-bold hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-orange-200"
            >
              {initialData ? 'Salvar Alterações' : 'Publicar Agora'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContentFormModal;
