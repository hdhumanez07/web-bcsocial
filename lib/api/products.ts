import { apiClient } from "./client";
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string;
}
export interface CreateProductData {
  name: string;
  description: string;
  price: number;
  stock: number;
}
export interface UpdateProductData {
  name?: string;
  description?: string;
  price?: number;
  stock?: number;
}
export const productsApi = {
  getAll: async (token: string): Promise<Product[]> => {
    return apiClient.get<Product[]>("/products", token);
  },
  getById: async (id: string, token: string): Promise<Product> => {
    return apiClient.get<Product>(`/products/${id}`, token);
  },
  create: async (data: CreateProductData, token: string): Promise<Product> => {
    return apiClient.post<Product>("/products", data, token);
  },
  update: async (
    id: string,
    data: UpdateProductData,
    token: string
  ): Promise<Product> => {
    return apiClient.patch<Product>(`/products/${id}`, data, token);
  },
  delete: async (id: string, token: string): Promise<void> => {
    return apiClient.delete<void>(`/products/${id}`, token);
  },
};
