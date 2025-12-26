
export enum ContentType {
  CURATION = 'Curadoria',
  PODCAST = 'Podcasts',
  VIDEO = 'Vídeos',
  TEXT = 'Textos',
  PDF = 'PDFs',
  RESEARCH = 'Pesquisas'
}

export interface ContentItem {
  id: string;
  type: ContentType;
  title: string;
  description: string;
  url: string;
  date: string;
  author: string;
}

export interface AppState {
  isAdmin: boolean;
  activeTab: ContentType;
  items: ContentItem[];
}
