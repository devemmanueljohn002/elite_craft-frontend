import { useState } from "react";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { id: "1", name: "Upholstered Queen Bed", price: 320000, quantity: 1 },
    { id: "2", name: "Modern Wooden Chair", price: 85000, quantity: 2 },
  ]);

  const updateQty = (id: string, qty: number) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, qty) } : item
      )
    );
  };

  const removeItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const deliveryFee = subtotal > 500000 ? 0 : 20000;
  const total = subtotal + deliveryFee;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* CART ITEMS */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.length === 0 && (
            <p className="text-gray-500">Your cart is empty.</p>
          )}

          {cartItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow p-4 flex justify-between items-center"
            >
              <div>
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm text-gray-500">₦{item.price.toLocaleString()}</p>
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="number"
                  min={1}
                  value={item.quantity}
                  onChange={(e) => updateQty(item.id, Number(e.target.value))}
                  className="w-16 border rounded-lg px-2 py-1"
                />
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-red-600 text-sm hover:underline"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* SUMMARY */}
        <div className="bg-white rounded-xl shadow p-5 h-fit">
          <h2 className="font-semibold mb-4">Order Summary</h2>

          <div className="flex justify-between text-sm mb-2">
            <span>Subtotal</span>
            <span>₦{subtotal.toLocaleString()}</span>
          </div>

          <div className="flex justify-between text-sm mb-2">
            <span>Delivery</span>
            <span>
              {deliveryFee === 0 ? "Free" : `₦${deliveryFee.toLocaleString()}`}
            </span>
          </div>

          <div className="border-t my-3" />

          <div className="flex justify-between font-bold text-lg mb-4">
            <span>Total</span>
            <span>₦{total.toLocaleString()}</span>
          </div>

          <button className="w-full bg-black text-white py-3 rounded-xl hover:opacity-90">
            Proceed to Checkout
          </button>

          <p className="text-xs text-gray-500 text-center mt-3">
            Delivery within 7 working days
          </p>
        </div>
      </div>
    </div>
  );
}

