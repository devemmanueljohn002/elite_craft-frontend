import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import { CartPage } from "./app/carts/CartPage";
import Login from "./app/auth/Login";
import Register from "./app/auth/Register";
import ProductList from "./app/products/ProductList";
import ProductDetails from "./app/products/ProductDetails";
import CheckoutPage from "./app/components/pages/CheckoutPage";
import HomePage from "./app/components/pages/HomePage";
import { AdminDashboard } from "./app/admin/Dashboard";
import { ManageOrders } from "./app/admin/ManageOrders";
import { ManageProducts } from "./app/admin/ManageProduct";
import ResetPassword from "./app/auth/ResetPassword";
import ForgetPassword from "./app/auth/ForgetPassword";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "shop", element: <ProductList /> },
      { path: "product/:id", element: <ProductDetails /> },
      { path: "cart", element: <CartPage /> },
      { path: "checkout", element: <CheckoutPage /> },
      { path: "reset-password", element: <ResetPassword /> },
      { path: "forgot-password", element: <ForgetPassword /> },
      { path: "login", element: <Login /> },
      { path: "account", element: <Register /> },
      {path: "admin/dashboard", element: <AdminDashboard />},
      {path: "admin/products", element: <ManageProducts />},
      {path: "admin/orders", element: <ManageOrders />},

    ],
  },
]);
