import axios from 'axios';
import type { OrderPayload, Product } from './types';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

export const fetchProducts = async (): Promise<Product[]> => {
  const { data } = await apiClient.get<Product[]>('/products');
  return data;
};

export const submitOrder = async (payload: OrderPayload) => {
  const { data } = await apiClient.post('/orders', payload);
  return data;
};
