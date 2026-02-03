import axios from "axios";

export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  stock: number;
  createdAt: string;
}

const API_URL = "http://localhost:5000/api/products";

export const productService = {
  async getAllProducts(): Promise<Product[]> {
    const { data } = await axios.get(API_URL);
    return data;
  },

  async getProductById(id: string): Promise<Product> {
    const { data } = await axios.get(`${API_URL}/${id}`);
    return data;
  },

  async createProduct(product: Partial<Product>) {
    const { data } = await axios.post(API_URL, product);
    return data;
  },

  async updateProduct(id: string, product: Partial<Product>) {
    const { data } = await axios.put(`${API_URL}/${id}`, product);
    return data;
  },

  async deleteProduct(id: string) {
    const { data } = await axios.delete(`${API_URL}/${id}`);
    return data;
  },
};
