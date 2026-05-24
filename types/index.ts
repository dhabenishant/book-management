export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface Book {
  _id?: string;
  id?: string;
  title: string;
  author: string;
  isbn: string;
  category: string;
  price: number;
  published_date: string;
  description: string;
  cover_image: string;
  stock: number;
  created_by?: string;
  created_at?: string;
}

export interface BooksResponse {
  data: Book[];
  total: number;
  page: number;
  limit: number;
  pages: number;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  setLoading: (loading: boolean) => void;
  logout: () => void;
}

export interface ThemeState {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}
