import axios from "axios";

const API_BASE_URL = "https://api.elitecraft.com/admin";

export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
  description: string;
  image: string;
}

export interface Order {
  id: string;
  customerName: string;
  totalAmount: number;
  status: "pending" | "processing" | "completed" | "cancelled";
  createdAt: string;
}

export const adminService = {
  // PRODUCTS
  async getProducts(): Promise<Product[]> {
    const res = await axios.get(`${API_BASE_URL}/products`);
    return res.data;
  },

  async createProduct(product: Omit<Product, "id" | "createdAt">) {
    const res = await axios.post(`${API_BASE_URL}/products`, product);
    return res.data;
  },

  async deleteProduct(id: string) {
    await axios.delete(`${API_BASE_URL}/products/${id}`);
  },

  // AUTH

  async createUser(id: string) {
    const res = await axios.get(`${API_BASE_URL}/user/${id}`);
    return res.data;
  },
  async delateUser(id: string) {
    const res = await axios.get(`${API_BASE_URL}/user/${id}`);
    return res.data;
  },
  async getUser(id: string) {
    const res = await axios.get(`${API_BASE_URL}/user/${id}`);
    return res.data;
  },
  // async authService(id: string) {
  //   const res = await axios.get(`${API_BASE_URL}/user/${id}`);
  //   return res.data;
  // },

  // ORDERS
  async getOrders(): Promise<Order[]> {
    const res = await axios.get(`${API_BASE_URL}/orders`);
    return res.data;
  },

  async updateOrderStatus(id: string, status: Order["status"]) {
    const res = await axios.patch(`${API_BASE_URL}/orders/${id}`, { status });
    return res.data;
  },
};
