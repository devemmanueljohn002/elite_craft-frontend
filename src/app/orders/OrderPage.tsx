import { useState } from "react";
import { orderService } from "../services/order.service";
import { useCart } from "../carts/cart.store";

// Type for the order form
interface OrderForm {
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: "paystack" | "bank_transfer" | "whatsapp";
}

export function OrderPage() {
  // Get cart values from context
  const { items, subtotal, deliveryFee, total, clearCart } = useCart();

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState<OrderForm>({
    customerName: "",
    phone: "",
    address: "",
    paymentMethod: "paystack",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const submitOrder = async () => {
    if (!items.length) {
      alert("Your cart is empty");
      return;
    }

    setLoading(true);
    try {
      await orderService.createOrder({
        ...form,
        items,
        subtotal,
        deliveryFee,
        total,
      });

      clearCart();
      setSuccess(true);
    } catch (error) {
      console.error(error);
      alert("Order failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
        <div className="bg-white rounded-xl shadow p-8 max-w-md text-center">
          <h2 className="text-2xl font-bold mb-2">Order Placed 🎉</h2>
          <p className="text-gray-600 mb-4">
            Your EliteCraft furniture is being prepared.
          </p>
          <p className="text-sm text-gray-500">
            Delivery within 7 working days.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto grid gap-6 lg:grid-cols-2">
        {/* LEFT: Checkout Form */}
        <div className="bg-white rounded-xl shadow p-6 space-y-6">
          <h1 className="text-2xl font-bold">Checkout</h1>

          {/* CUSTOMER INFO */}
          <div className="space-y-4">
            <input
              name="customerName"
              placeholder="Full Name"
              value={form.customerName}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500"
            />
            <input
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500"
            />
            <textarea
              name="address"
              placeholder="Delivery Address"
              value={form.address}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* PAYMENT */}
          <div>
            <label className="block font-medium mb-2">Payment Method</label>
            <select
              name="paymentMethod"
              value={form.paymentMethod}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500"
            >
              <option value="paystack">Paystack (Card / Transfer)</option>
              <option value="bank_transfer">Bank Transfer</option>
              <option value="whatsapp">WhatsApp Order</option>
            </select>
          </div>

          {/* PLACE ORDER BUTTON */}
          <button
            disabled={loading}
            onClick={submitOrder}
            className="w-full bg-black text-white py-3 rounded-xl hover:opacity-90 disabled:opacity-50"
          >
            {loading ? "Placing Order..." : "Place Order"}
          </button>
        </div>

        {/* RIGHT: Sticky Summary Card */}
        <div className="lg:sticky lg:top-6">
          <div className="bg-white rounded-xl shadow p-6 space-y-4">
            <h2 className="text-xl font-bold border-b pb-2">Order Summary</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₦{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery</span>
                <span>{deliveryFee === 0 ? "Free" : `₦${deliveryFee.toLocaleString()}`}</span>
              </div>
              <div className="flex justify-between font-bold text-lg border-t pt-2">
                <span>Total</span>
                <span>₦{total.toLocaleString()}</span>
              </div>
            </div>

            <div className="mt-4 text-sm text-gray-500">
              Note: Payment methods include card, bank transfer, or WhatsApp order.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
