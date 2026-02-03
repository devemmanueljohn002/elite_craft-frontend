import axios from "axios";
import type { CartItem } from "../carts/CartPage";

const API_BASE_URL = "https://api.elitecraft.com/orders";

export interface CreateOrderPayload {
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: "paystack" | "bank_transfer" | "whatsapp";
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
}

export interface OrderResponse {
  id: string;
  status: "pending" | "processing" | "completed";
  createdAt: string;
}

export const orderService = {
  async createOrder(payload: CreateOrderPayload): Promise<OrderResponse> {
    const res = await axios.post(API_BASE_URL, payload);
    return res.data;
  },

  async getOrderById(orderId: string): Promise<OrderResponse> {
    const res = await axios.get(`${API_BASE_URL}/${orderId}`);
    return res.data;
  },
};
