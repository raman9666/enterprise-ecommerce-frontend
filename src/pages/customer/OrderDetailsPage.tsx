import { useParams } from "react-router-dom";
import { useAppSelector } from "../../hooks/reduxHooks";

const OrderDetailsPage = () => {
  const { id } = useParams();

  const order = useAppSelector((state) =>
    state.orders.orders.find((item) => item.id === id)
  );

  if (!order) {
    return (
      <div className="bg-white rounded-2xl border p-8 text-center text-gray-500">
        Order not found
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Order Details</h1>

      <div className="bg-white rounded-2xl border shadow-sm p-6 mb-6">
        <p><strong>Order ID:</strong> {order.id}</p>
        <p><strong>Date:</strong> {order.date}</p>
        <p><strong>Status:</strong> {order.status}</p>
        <p><strong>Total:</strong> ₹ {order.amount}</p>
      </div>

      <div className="bg-white rounded-2xl border shadow-sm p-6">
        <h2 className="text-xl font-bold mb-4">Items</h2>

        {order.items.map((item) => (
          <div key={item.id} className="flex justify-between border-b py-3">
            <span>{item.title} × {item.quantity}</span>
            <span>₹ {item.price * item.quantity}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderDetailsPage;