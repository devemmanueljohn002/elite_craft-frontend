import { useEffect, useState } from "react";
import { adminService, Order } from "../services/admin.service";

export function ManageOrders() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    adminService.getOrders().then(setOrders);
  }, []);

  const updateStatus = async (id: string, status: Order["status"]) => {
    await adminService.updateOrderStatus(id, status);
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status } : o))
    );
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Manage Orders</h1>

      <div className="grid gap-4">
        {orders.map((order) => (
          <div
            key={order.id}
            className="bg-white rounded-xl shadow p-4 flex justify-between items-center"
          >
            <div>
              <p className="font-semibold">{order.customerName}</p>
              <p className="text-sm text-gray-500">₦{order.totalAmount.toLocaleString()}</p>
            </div>

            <select
              value={order.status}
              onChange={(e) =>
                updateStatus(order.id, e.target.value as Order["status"])
              }
              className="border rounded-lg px-3 py-2"
            >
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        ))}
      </div>
    </div>
  );
}
