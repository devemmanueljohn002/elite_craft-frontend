// src/pages/HomePage.tsx
import { Link } from "react-router-dom";
import Button from "../Botton";
import { useEffect, useState } from "react";
import { adminService, Product } from "../../services/admin.service";
import { motion } from "framer-motion";

const categories = [
  { name: "Chairs", image: "/images/chair.jpg", link: "/shop" },
  { name: "Beds", image: "/images/bed.jpg", link: "/shop" },
  { name: "Tables", image: "/images/table.jpg", link: "/shop" },
  { name: "Wardrobes", image: "/images/wardrobe.jpg", link: "/shop" },
];

const HomePage = () => {
  const [featured, setFeatured] = useState<Product[]>([]);

  useEffect(() => {
    // Fetch latest 4 products as featured
    adminService.getProducts().then((data) => setFeatured(data.slice(0, 4)));
  }, []);

  return (
    <div className="space-y-16">
      {/* HERO SECTION */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Premium Furniture for Every Nigerian Home
          </h1>
          <p className="text-gray-600 mb-8">
            Elegant, durable, and delivered within 7 days. Shop chairs, beds,
            tables, and wardrobes online.
          </p>
          <Link to="/shop">
            <Button variant="primary">Shop Now</Button>
          </Link>
        </div>
      </section>

      {/* CATEGORIES SECTION */}
      <section className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-bold mb-6">Shop by Category</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <Link
              to={cat.link}
              key={cat.name}
              className="relative overflow-hidden rounded-xl shadow-lg group"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-48 object-cover transition-transform group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-white font-bold text-lg">
                {cat.name}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-bold mb-6">Featured Products</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {featured.map((prod) => (
            <motion.div
              key={prod.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl shadow overflow-hidden flex flex-col"
            >
              <img
                src={`/images/products/${prod.id}.jpg`}
                alt={prod.name}
                className="h-48 w-full object-cover"
              />
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-semibold text-lg">{prod.name}</h3>
                  <p className="text-gray-500 text-sm">{prod.category}</p>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="font-bold">₦{prod.price.toLocaleString()}</span>
                  <Link to={`/product/${prod.id}`}>
                    <Button variant="secondary" className="text-sm px-3 py-1">
                      View
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-black text-white py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">Your Dream Furniture Awaits</h2>
        <p className="mb-6 text-gray-300">
          Browse our collections and order online. Delivered in 7 working days.
        </p>
        <Link to="/shop">
          <Button variant="primary">Start Shopping</Button>
        </Link>
      </section>
    </div>
  );
};

export default HomePage;
