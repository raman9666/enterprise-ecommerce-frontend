import { Link } from "react-router-dom";
import { useAppSelector } from "../../hooks/reduxHooks";
import EmptyState from "../../components/common/EmptyState";
import PageContainer from "../../components/common/PageContainer";

const OrdersPage = () => {
  const { orders } = useAppSelector(
    (state) => state.orders
  );

  return (
  <PageContainer>
      <h1 className="text-3xl font-bold mb-6">
        My Orders
      </h1>

      <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
        {orders.length > 0 ? (
          <table className="w-full text-left">
            <thead className="bg-slate-100">
              <tr>
                <th className="p-4">Order ID</th>
                <th className="p-4">Date</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Status</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-t">
                  <td className="p-4 font-medium">
                    {order.id}
                  </td>

                  <td className="p-4">
                    {order.date}
                  </td>

                  <td className="p-4">
                    ₹ {order.amount}
                  </td>

                  <td className="p-4">
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                      {order.status}
                    </span>
                  </td>

                  <td className="p-4">
                    <Link
                      to={`/orders/${order.id}`}
                      className="text-blue-600 font-medium"
                    >
                      View Details
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <EmptyState
            title="No Orders Found"
            description="Your placed orders will appear here"
          />
        )}
      </div>
    </PageContainer>
  );
};

export default OrdersPage;