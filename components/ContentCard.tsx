
import React from 'react';
import { ContentItem, ContentType } from '../types';

interface Props {
  item: ContentItem;
  isAdmin: boolean;
  onDelete: (id: string) => void;
  onEdit: (item: ContentItem) => void;
}

const ContentCard: React.FC<Props> = ({ item, isAdmin, onDelete, onEdit }) => {
  const getIcon = (type: ContentType) => {
    switch (type) {
      case ContentType.PODCAST: return '🎙️';
      case ContentType.VIDEO: return '🎥';
      case ContentType.PDF: return '📄';
      case ContentType.TEXT: return '✍️';
      case ContentType.RESEARCH: return '🔬';
      default: return '✨';
    }
  };

  const getThemeColors = (type: ContentType) => {
    switch (type) {
      case ContentType.PODCAST: return 'border-purple-100 bg-purple-50/30 text-purple-600 ring-purple-500';
      case ContentType.VIDEO: return 'border-red-100 bg-red-50/30 text-red-600 ring-red-500';
      case ContentType.PDF: return 'border-blue-100 bg-blue-50/30 text-blue-600 ring-blue-500';
      case ContentType.TEXT: return 'border-orange-100 bg-orange-50/30 text-orange-600 ring-orange-500';
      case ContentType.RESEARCH: return 'border-emerald-100 bg-emerald-50/30 text-emerald-600 ring-emerald-500';
      default: return 'border-indigo-100 bg-indigo-50/30 text-indigo-600 ring-indigo-500';
    }
  };

  return (
    <div className={`bg-white rounded-[2.5rem] shadow-[0_10px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_30px_60px_rgba(79,70,229,0.12)] hover:-translate-y-2 transition-all duration-500 p-8 md:p-10 border border-slate-100 flex flex-col h-full relative group overflow-hidden`}>
      {/* Dynamic Background Gradient on Hover */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-transparent to-transparent group-hover:via-indigo-500 transition-all duration-700"></div>
      
      {isAdmin && (
        <div className="absolute top-6 right-6 flex gap-2 opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
          <button 
            onClick={() => onEdit(item)}
            className="bg-indigo-500 text-white w-10 h-10 rounded-full flex items-center justify-center shadow-xl hover:scale-110 active:scale-90 transition-all"
            title="Editar Material"
          >
            ✎
          </button>
          <button 
            onClick={() => onDelete(item.id)}
            className="bg-red-500 text-white w-10 h-10 rounded-full flex items-center justify-center shadow-xl hover:scale-110 active:scale-90 transition-all"
            title="Excluir Material"
          >
            ✕
          </button>
        </div>
      )}
      
      <div className="flex items-center gap-4 mb-6">
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow-inner ${getThemeColors(item.type).split(' ').slice(0,2).join(' ')}`}>
          {getIcon(item.type)}
        </div>
        <div className="flex flex-col">
          <span className={`text-[9px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full w-fit ${getThemeColors(item.type)} border`}>
            {item.type}
          </span>
          <span className="text-[10px] text-slate-400 font-bold uppercase mt-1 tracking-wider">{item.date}</span>
        </div>
      </div>
      
      <h3 className="text-2xl font-black mb-4 text-slate-800 leading-tight group-hover:text-indigo-600 transition-colors">
        {item.title}
      </h3>
      
      <p className="text-slate-500 text-sm md:text-base mb-8 flex-grow leading-relaxed font-medium">
        {item.description}
      </p>
      
      <div className="mt-auto pt-8 border-t border-slate-50 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px]">👤</div>
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">Ricardo Barros</span>
        </div>
        <a 
          href={item.url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="relative inline-flex items-center gap-2 group/btn"
        >
          <span className="bg-slate-900 text-white px-7 py-3 rounded-full text-xs font-black shadow-lg group-hover/btn:bg-indigo-600 group-hover/btn:shadow-indigo-200 transition-all">
            Acessar Agora
          </span>
          <span className="absolute -right-2 top-1/2 -translate-y-1/2 bg-yellow-400 text-slate-900 w-8 h-8 rounded-full flex items-center justify-center text-xs font-black opacity-0 group-hover/btn:opacity-100 group-hover/btn:translate-x-2 transition-all">
            →
          </span>
        </a>
      </div>
    </div>
  );
};

export default ContentCard;
