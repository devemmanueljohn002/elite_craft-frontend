import { Outlet } from "react-router-dom";
import Footer from "./app/components/Footer";
import Navbar from "./app/components/Navbar";

export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 bg-gray-50 p-6">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
