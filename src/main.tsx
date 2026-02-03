import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import "./index.css";
import { CartProvider } from "./app/carts/cart.store";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
//     <CartProvider>
//       <RouterProvider router={router} />
//     </CartProvider>
//   </React.StrictMode>
);
