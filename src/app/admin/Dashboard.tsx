import { useEffect, useState } from "react";
import { adminService, Order } from "../services/admin.service"; 



interface Stats {
  totalProducts: number;
  totalOrders: number;
  pendingOrders: number;
  revenue: number;
}

export function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);

  useEffect(() => {
    async function loadDashboard() {
      // Get products and orders from the service
      const [products, orders] = await Promise.all([
        adminService.getProducts(),
        adminService.getOrders(),
      ]);

      const revenue = orders
        .filter((o) => o.status === "completed")
        .reduce((sum, o) => sum + o.totalAmount, 0);

      setStats({
        totalProducts: products.length,
        totalOrders: orders.length,
        pendingOrders: orders.filter((o) => o.status === "pending").length,
        revenue,
      });

      setRecentOrders(orders.slice(0, 5));
    }

    loadDashboard();
  }, []);

  if (!stats) return <div className="p-6">Loading dashboard...</div>;

  return (
    <div className="p-6 space-y-8">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>

      {/* STATS */}
      <div className="grid md:grid-cols-4 gap-6">
        <StatCard title="Products" value={stats.totalProducts} />
        <StatCard title="Orders" value={stats.totalOrders} />
        <StatCard title="Pending Orders" value={stats.pendingOrders} />
        <StatCard
          title="Revenue"
          value={`₦${stats.revenue.toLocaleString()}`}
        />
      </div>

      {/* RECENT ORDERS */}
      <div className="bg-white rounded-xl shadow">
        <div className="p-4 border-b font-semibold">Recent Orders</div>
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-3 text-left">Customer</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {recentOrders.map((o) => (
              <tr key={o.id} className="border-t">
                <td className="p-3">{o.customerName}</td>
                <td className="p-3 text-center">
                  ₦{o.totalAmount.toLocaleString()}
                </td>
                <td className="p-3 text-center capitalize">{o.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatCard({ title, value }: { title: string; value: string | number }) {
  return (
    <div className="bg-white rounded-xl shadow p-5">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-2xl font-bold mt-1">{value}</p>
    </div>
  );
}
