import { useCart } from "../../carts/cart.store";
import Button from "../../components/Botton";

const CheckoutPage = () => {
  const { items, subtotal, deliveryFee, total, clearCart } = useCart();

  const placeOrder = () => {
    alert("Order placed successfully 🎉");
    clearCart();
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Checkout</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* SHIPPING FORM */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow p-6 space-y-4">
          <h2 className="font-semibold text-lg">Shipping Details</h2>

          <input
            className="w-full border rounded-lg px-4 py-3"
            placeholder="Full Name"
          />
          <input
            className="w-full border rounded-lg px-4 py-3"
            placeholder="Phone Number"
          />
          <input
            className="w-full border rounded-lg px-4 py-3"
            placeholder="Delivery Address"
          />

          <textarea
            className="w-full border rounded-lg px-4 py-3"
            placeholder="Order notes (optional)"
          />
          <textarea 
          className="w-full border rounded-lg px-4 py-3"
          placeholder="When are you Expenting the Order?"
          />
        </div>

        {/* ORDER SUMMARY */}
        <div className="bg-white rounded-xl shadow p-6 h-fit">
          <h2 className="font-semibold text-lg mb-4">Order Summary</h2>

          <div className="space-y-2 text-sm">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between">
                <span>
                  {item.name} × {item.quantity}
                </span>
                <span>
                  ₦{(item.price * item.quantity).toLocaleString()}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t my-4" />

          <div className="flex justify-between text-sm mb-2">
            <span>Subtotal</span>
            <span>₦{subtotal.toLocaleString()}</span>
          </div>

          <div className="flex justify-between text-sm mb-2">
            <span>Delivery</span>
            <span>
              {deliveryFee === 0
                ? "Free"
                : `₦${deliveryFee.toLocaleString()}`}
            </span>
          </div>

          <div className="border-t my-4" />

          <div className="flex justify-between font-bold text-lg mb-4">
            <span>Total</span>
            <span>₦{total.toLocaleString()}</span>
          </div>

          <Button onClick={placeOrder} className="w-full bg-gray-200 text-white font-semibold">
            Place Order
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
