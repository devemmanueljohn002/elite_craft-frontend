import { useCart } from "../carts/cart.store";
import { Product } from "../services/product.service";
import { Link } from "react-router-dom";

interface Props {
  product: Product;
}

const ProductCard = ({ product }: Props) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({
      id: product._id,        // <-- ensure this matches your Product interface
      name: product.name,
      price: product.price,
      quantity: 1,
    });
  };

  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden">
      <Link to={`/products/${product._id}`}>
        <img
          src={product.image}
          alt={product.name}
          className="h-48 w-full object-cover"
        />
      </Link>

      <div className="p-4 space-y-2">
        <h3 className="font-semibold text-lg">{product.name}</h3>

        <p className="text-gray-500 text-sm line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between">
          <span className="font-bold text-indigo-600">
            ₦{product.price.toLocaleString()}
          </span>

          <button
            onClick={handleAddToCart}
            className="bg-indigo-600 text-white px-4 py-1.5 rounded-md text-sm hover:bg-indigo-700"
            disabled={product.stock === 0} // optional: prevent adding out-of-stock
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
