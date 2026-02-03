import { Link } from "react-router-dom";
import { useCart } from "../carts/cart.store"; // uncomment and use your cart store
import { authService } from "../services/auth.service";

const Navbar = () => {
  const { items } = useCart(); // get cart items
  const isAuth = authService.isAuthenticated();

  return (
    <nav className="bg-white border-b sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-gray-800">
          EliteCraft
        </Link>

        {/* Main Links */}
        <div className="hidden md:flex space-x-6 items-center">
          <Link to="/shop" className="text-gray-700 hover:text-gray-900">
            Shop
          </Link>
          <Link to="/checkout" className="text-gray-700 hover:text-gray-900">
            Checkout
          </Link>
          <Link to="/admin/dashboard" className="text-gray-700 hover:text-gray-900">
            Admin
          </Link>
        </div>

        {/* Cart + Auth */}
        <div className="flex items-center space-x-4">
          {/* Cart */}
          <Link to="/cart" className="relative text-gray-700 hover:text-gray-900">
            Cart
            {items.length > 0 && (
              <span className="absolute -top-2 -right-3 bg-black text-white text-xs rounded-full px-2">
                {items.length}
              </span>
            )}
          </Link>

          {/* Auth */}
          {isAuth ? (
            <Link to="/account" className="text-gray-700 hover:text-gray-900">
              Account
            </Link>
          ) : (
            <Link to="/login" className="text-gray-700 hover:text-gray-900">
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
