
import React, { useState } from 'react';
import { ContentType, ContentItem } from '../types';

interface Props {
  activeTab: ContentType;
  onClose: () => void;
  onAdd: (item: ContentItem) => void;
}

const AddContentModal: React.FC<Props> = ({ activeTab, onClose, onAdd }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [url, setUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newItem: ContentItem = {
      id: Date.now().toString(),
      type: activeTab,
      title,
      description,
      url,
      date: new Date().toLocaleDateString('pt-BR'),
      author: 'Ricardo de Faria Barros'
    };
    onAdd(newItem);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
      <div className="bg-white w-full max-w-md rounded-3xl p-8 shadow-2xl animate-in fade-in zoom-in duration-200">
        <h2 className="text-2xl font-bold mb-6 text-slate-800 flex items-center gap-2">
          <span>Adicionar {activeTab}</span>
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Título</label>
            <input 
              required
              className="w-full border border-slate-200 rounded-xl p-3 focus:ring-2 focus:ring-orange-400 outline-none"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex: A importância da Logoterapia"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Descrição Curta</label>
            <textarea 
              required
              className="w-full border border-slate-200 rounded-xl p-3 focus:ring-2 focus:ring-orange-400 outline-none h-24"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Descreva brevemente o conteúdo..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Link / URL</label>
            <input 
              required
              type="url"
              className="w-full border border-slate-200 rounded-xl p-3 focus:ring-2 focus:ring-orange-400 outline-none"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://..."
            />
          </div>
          <div className="flex gap-3 pt-4">
            <button 
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50"
            >
              Cancelar
            </button>
            <button 
              type="submit"
              className="flex-1 px-4 py-3 rounded-xl bg-orange-500 text-white font-bold hover:bg-orange-600 shadow-lg shadow-orange-200"
            >
              Postar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddContentModal;
