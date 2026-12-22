export interface ProjectTextBlock {
  type: 'text';
  title?: string;
  text: string[];
  img?: string;
  caption?: string;
}

export interface ProjectWideBlock {
  type: 'wide';
  img: string;
  caption?: string;
}

export interface ProjectPairOrTripleBlock {
  type: 'pair' | 'triple';
  imgs: [string, string?][];
}

export type ProjectBlock =
  | ProjectTextBlock
  | ProjectWideBlock
  | ProjectPairOrTripleBlock;

export interface ProjectPlan {
  type?: string;
  title: string;
  img: string;
  caption?: string;
}

export interface PressItem {
  title: string;
  year: number | string;
  url?: string;
}

export interface Project {
  id: string;
  name: string;
  loc: string;
  region?: string;
  sector: string;
  year: number;
  status: string;
  area?: string;
  client?: string;
  img: string;
  gallery?: string[];
  summary: string;
  services?: string[];
  overview?: string[];
  blocks?: ProjectBlock[];
  plans?: ProjectPlan[];
  credits?: Record<string, string>;
  press?: PressItem[];
  text?: string;
  order?: number;
}

export interface NewsItem {
  id: number;
  label?: string;
  date?: string;
  tag: string;
  title: string;
  img: string;
  gallery?: string[];
  text: string;
  subtitle?: string;
  facts?: { k: string; v: string }[];
  highlights?: string[];
  order?: number;
}

export type ThemeMode = 'dark' | 'light';
