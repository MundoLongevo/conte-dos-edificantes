
import React, { useState, useEffect } from 'react';
import { ContentType, ContentItem } from './types';
import MotivationalHero from './components/MotivationalHero';
import ContentCard from './components/ContentCard';
import AdminLogin from './components/AdminLogin';
import ContentFormModal from './components/ContentFormModal';

const App: React.FC = () => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [activeTab, setActiveTab] = useState<ContentType>(ContentType.CURATION);
  const [items, setItems] = useState<ContentItem[]>([]);
  const [editingItem, setEditingItem] = useState<ContentItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const tabColors: Record<ContentType, string> = {
    [ContentType.CURATION]: 'from-blue-500 to-indigo-600',
    [ContentType.PODCAST]: 'from-purple-500 to-pink-600',
    [ContentType.VIDEO]: 'from-red-500 to-rose-600',
    [ContentType.TEXT]: 'from-amber-400 to-orange-500',
    [ContentType.PDF]: 'from-emerald-400 to-teal-600',
    [ContentType.RESEARCH]: 'from-cyan-500 to-blue-600',
  };

  const tabIcons: Record<ContentType, string> = {
    [ContentType.CURATION]: '✨',
    [ContentType.PODCAST]: '🎙️',
    [ContentType.VIDEO]: '🎥',
    [ContentType.TEXT]: '✍️',
    [ContentType.PDF]: '📄',
    [ContentType.RESEARCH]: '🔬',
  };

  useEffect(() => {
    const saved = localStorage.getItem('animo_content_v2');
    if (saved) {
      setItems(JSON.parse(saved));
    } else {
      const initialItems: ContentItem[] = [
        {
          id: '1',
          type: ContentType.CURATION,
          title: 'A busca de sentido: Um guia prático',
          description: 'Como aplicar os princípios de Viktor Frankl no cotidiano para uma vida mais resiliente.',
          url: 'https://animodh.com.br',
          date: '15/05/2024',
          author: 'Ricardo de Faria Barros'
        },
        {
          id: '2',
          type: ContentType.PODCAST,
          title: 'Logoterapia e o Futuro',
          description: 'Uma conversa sobre como encontrar propósito em um mundo cada vez mais digital e acelerado.',
          url: 'https://spotify.com',
          date: '18/05/2024',
          author: 'Ricardo de Faria Barros'
        }
      ];
      setItems(initialItems);
      localStorage.setItem('animo_content_v2', JSON.stringify(initialItems));
    }
  }, []);

  const handleLogin = (pass: string) => {
    if (isAdmin) {
      setIsAdmin(false);
    } else if (pass === 'ricardo2025') {
      setIsAdmin(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      alert('Acesso negado.');
    }
  };

  const handleSaveItem = (item: ContentItem) => {
    let newItems;
    if (editingItem) {
      newItems = items.map(i => i.id === item.id ? item : i);
    } else {
      newItems = [item, ...items];
    }
    setItems(newItems);
    localStorage.setItem('animo_content_v2', JSON.stringify(newItems));
    setEditingItem(null);
  };

  const handleDeleteItem = (id: string) => {
    if (confirm('Deseja remover este item permanentemente?')) {
      const newItems = items.filter(i => i.id !== id);
      setItems(newItems);
      localStorage.setItem('animo_content_v2', JSON.stringify(newItems));
    }
  };

  const startEditing = (item: ContentItem) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const filteredItems = items.filter(item => item.type === activeTab);

  return (
    <div className="min-h-screen bg-[#fafbff] pb-20 selection:bg-indigo-100 selection:text-indigo-900">
      {/* Dynamic Navigation Header */}
      <header className="bg-white/90 backdrop-blur-2xl sticky top-0 z-50 border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
          <div 
            className="flex flex-col cursor-pointer hover:opacity-80 transition-opacity" 
            onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
          >
            <h1 className="text-2xl md:text-3xl font-black bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent leading-none tracking-tighter">
              Animo DH
            </h1>
            <span className="text-[9px] uppercase tracking-[0.4em] font-black text-slate-400 mt-1">Desenvolvimento Humano</span>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-4 text-xs font-black text-slate-400 uppercase tracking-widest">
               <span className="bg-slate-100 px-3 py-1 rounded-full text-slate-500">Ricardo Barros</span>
               <a href="mailto:ricardo@animodh.com.br" className="text-indigo-500 hover:scale-105 transition-transform lowercase tracking-normal font-medium">ricardo@animodh.com.br</a>
            </div>
            {isAdmin && (
              <div className="bg-orange-500 text-white px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest animate-pulse border-2 border-orange-200">
                Admin
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <MotivationalHero authorName="Ricardo de Faria Barros" />

      {/* Categories Navigation Bar */}
      <div className="sticky top-20 z-40 max-w-7xl mx-auto px-4 md:px-8 -mt-10">
        <div className="bg-white/80 backdrop-blur-xl shadow-[0_20px_50px_rgba(79,70,229,0.15)] rounded-[2.5rem] p-2.5 border border-white/50 flex overflow-x-auto no-scrollbar gap-2 scroll-smooth">
          {Object.values(ContentType).map((type) => (
            <button
              key={type}
              onClick={() => setActiveTab(type)}
              className={`whitespace-nowrap flex items-center gap-2.5 px-6 py-4 rounded-[1.8rem] text-sm font-black transition-all duration-500 ${
                activeTab === type 
                  ? `bg-gradient-to-r ${tabColors[type]} text-white shadow-xl shadow-indigo-100 scale-100` 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <span className="text-lg">{tabIcons[type]}</span>
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Content Container */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 mt-16 md:mt-24 min-h-[500px]">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-5">
               <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter">
                 {activeTab}
               </h2>
               <div className={`h-2 md:h-3 w-16 md:w-24 bg-gradient-to-r ${tabColors[activeTab]} rounded-full shadow-lg shadow-indigo-100 animate-pulse`}></div>
            </div>
            <p className="text-slate-500 font-medium max-w-xl text-lg md:text-xl leading-relaxed">
              Curadoria de Ricardo de Faria Barros sobre saúde mental, longevidade e psicologia positiva.
            </p>
          </div>
          
          {isAdmin && (
            <button 
              onClick={() => { setEditingItem(null); setIsModalOpen(true); }}
              className="bg-indigo-600 text-white px-10 py-5 rounded-[2.5rem] font-black flex items-center gap-4 shadow-2xl shadow-indigo-200 hover:bg-indigo-700 hover:-translate-y-1 active:scale-95 transition-all w-full md:w-auto justify-center group"
            >
              <span className="text-2xl group-hover:rotate-90 transition-transform">+</span> 
              Postar Novo Material
            </button>
          )}
        </div>

        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {filteredItems.map(item => (
              <ContentCard 
                key={item.id} 
                item={item} 
                isAdmin={isAdmin} 
                onDelete={handleDeleteItem}
                onEdit={startEditing}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-32 md:py-48 bg-white/50 rounded-[4rem] border-2 border-dashed border-indigo-100 flex flex-col items-center justify-center">
            <div className="text-8xl mb-8 animate-bounce opacity-40">🪴</div>
            <h3 className="text-2xl md:text-3xl font-black text-slate-400">Preparando solo fértil...</h3>
            <p className="text-slate-500 mt-3 max-w-sm mx-auto font-medium">Novos conteúdos para nutrir sua mente serão postados em breve.</p>
          </div>
        )}
      </main>

      {/* Artistic Footer */}
      <footer className="max-w-7xl mx-auto px-4 md:px-8 mt-32 md:mt-48">
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-[4rem] p-12 md:p-24 text-white relative overflow-hidden shadow-2xl">
          <div className="relative z-10 flex flex-col lg:flex-row justify-between items-center gap-16">
            <div className="text-center lg:text-left space-y-6">
              <div className="inline-block p-4 bg-white/10 rounded-[2rem] backdrop-blur-md mb-4 text-4xl">👨‍⚕️</div>
              <h3 className="text-4xl md:text-6xl font-black tracking-tighter">Ricardo de Faria Barros</h3>
              <p className="text-slate-400 max-w-lg text-lg md:text-xl font-medium leading-relaxed">
                Especialista em <span className="text-indigo-400 font-bold">Psicologia Positiva</span> e <span className="text-pink-400 font-bold">Logoterapia</span>. 
                Dedicado a cultivar o potencial humano através do propósito e significado.
              </p>
            </div>
            
            <div className="flex flex-col items-center lg:items-end gap-10">
              <div className="flex flex-wrap justify-center lg:justify-end gap-4">
                <a 
                  href="mailto:ricardo@animodh.com.br" 
                  className="px-10 py-6 rounded-[2rem] bg-indigo-500 text-white font-black hover:bg-indigo-400 transition-all shadow-xl shadow-indigo-500/20 text-lg flex items-center gap-3"
                >
                  Falar com Ricardo <span className="text-2xl">→</span>
                </a>
              </div>
              <div className="text-slate-500 font-black uppercase tracking-[0.4em] text-[10px] text-center lg:text-right">
                Animo DH &copy; 2025 | Todos os Direitos Reservados
              </div>
            </div>
          </div>
          
          {/* Abstract Footer Blobs */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[120px] -mr-48 -mt-48"></div>
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-pink-500/10 rounded-full blur-[100px] -ml-24 -mb-24"></div>
        </div>
      </footer>

      {/* Login & Modals */}
      <AdminLogin onLogin={handleLogin} isAdmin={isAdmin} />
      
      {isModalOpen && (
        <ContentFormModal 
          activeTab={activeTab} 
          initialData={editingItem}
          onClose={() => { setIsModalOpen(false); setEditingItem(null); }} 
          onSubmit={handleSaveItem} 
        />
      )}
    </div>
  );
};

export default App;
