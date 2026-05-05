const QUOTES_URL = 'https://dummyjson.com/quotes/random';

export interface Quote {
  id: number;
  quote: string;
  author: string;
}

export interface Category {
  slug: string;
  name: string;
  url: string;
}

export const api = {
  async getRandomQuote(): Promise<Quote> {
    const response = await fetch(QUOTES_URL);
    if (!response.ok) throw new Error('Falha ao buscar frase motivacional');
    return response.json() as Promise<Quote>;
  },

  async getCategories(): Promise<Category[]> {
    return Promise.resolve(STATIC_CATEGORIES);
  },
};

export const STATIC_CATEGORIES: Category[] = [
  { slug: 'python', name: 'Python', url: '' },
  { slug: 'sistemas-operacionais', name: 'Sistemas Operacionais', url: '' },
  { slug: 'java', name: 'Java', url: '' },
  { slug: 'csharp', name: 'C#', url: '' },
  { slug: 'javascript', name: 'JavaScript', url: '' },
  { slug: 'c', name: 'C', url: '' },
  { slug: 'cpp', name: 'C++', url: '' },
  { slug: 'cybersecurity', name: 'CyberSecurity', url: '' },
  { slug: 'ia', name: 'IA', url: '' },
  { slug: 'ruby', name: 'Ruby', url: '' },
  { slug: 'database', name: 'Data Base', url: '' },
];

export const categoryIcons: Record<string, string> = {
  python: 'PY',
  'sistemas-operacionais': 'SO',
  java: 'JV',
  csharp: 'C#',
  javascript: 'JS',
  c: 'C',
  cpp: 'C+',
  cybersecurity: 'CS',
  ia: 'IA',
  ruby: 'RB',
  database: 'DB',
  default: '??',
};

export function getCategoryIcon(slug: string): string {
  return categoryIcons[slug] ?? categoryIcons.default;
}
