import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { productService, Product } from "../services/product.service";
import { useCart } from "../carts/cart.store";

const ProductDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const { addToCart } = useCart();

  useEffect(() => {
    if (!id) return;

    productService
      .getProductById(id)
      .then(setProduct)
      .catch(console.error);
  }, [id]);

  if (!product) {
    return <p className="text-center py-10">Loading product...</p>;
  }

  const handleAddToCart = () => {
    addToCart({
      id: product._id,
      name: product.name,
      price: product.price,
      quantity: 1,
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-2 gap-10">
      <img
        src={product.image}
        alt={product.name}
        className="rounded-xl shadow"
      />

      <div className="space-y-4">
        <h1 className="text-3xl font-bold">{product.name}</h1>

        <p className="text-gray-600">{product.description}</p>

        <p className="text-2xl font-semibold text-indigo-600">
          ₦{product.price.toLocaleString()}
        </p>

        <p className="text-sm text-gray-500">
          Category: {product.category}
        </p>

        <p
          className={`text-sm ${
            product.stock > 0 ? "text-green-600" : "text-red-600"
          }`}
        >
          {product.stock > 0 ? "In Stock" : "Out of Stock"}
        </p>

        <button
          disabled={product.stock === 0}
          onClick={handleAddToCart}
          className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 disabled:bg-gray-400"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductDetails;
