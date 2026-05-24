import axios from "axios";
import { useAuthStore } from "./store";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout();
      window.location.href = "/auth/login";
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: async (name: string, email: string, password: string, role: string) => {
    return api.post("/api/auth/register", { name, email, password, role });
  },
  login: async (email: string, password: string) => {
    return api.post("/api/auth/login", { email, password });
  },
  getProfile: async () => {
    return api.get("/api/auth/profile");
  },
};

export const booksAPI = {
  createBook: async (book: any) => {
    return api.post("/api/books", book);
  },
  getBooks: async (page: number, limit: number, search?: string, category?: string, sortBy?: string, sortOrder?: number) => {
    const params = {
      page,
      limit,
      ...(search && { search }),
      ...(category && { category }),
      ...(sortBy && { sort_by: sortBy }),
      ...(sortOrder && { sort_order: sortOrder }),
    };
    return api.get("/api/books", { params });
  },
  getBook: async (id: string) => {
    return api.get(`/api/books/${id}`);
  },
  updateBook: async (id: string, book: any) => {
    return api.put(`/api/books/${id}`, book);
  },
  deleteBook: async (id: string) => {
    return api.delete(`/api/books/${id}`);
  },
};

export const getErrorMessage = (error: any): string => {
  const detail = error.response?.data?.detail;
  if (typeof detail === "string") {
    return detail;
  }
  if (Array.isArray(detail)) {
    return detail.map((err: any) => {
      const field = err.loc && err.loc.length > 1 ? err.loc.slice(1).join(".") : (err.loc ? err.loc.join(".") : "");
      return `${field ? field + ": " : ""}${err.msg}`;
    }).join(", ");
  }
  return error.response?.data?.message || error.message || "An unexpected error occurred";
};

