import SalesChart from "../../components/admin/SalesChart";
import CategorySalesChart from "../../components/admin/CategorySalesChart";
import RecentActivity from "../../components/admin/RecentActivity";
import RevenueSummary from "../../components/admin/RevenueSummary";
import LowStockProducts from "../../components/admin/LowStockProducts";
import PageContainer from "../../components/common/PageContainer";

const AdminDashboardPage = () => {
  const stats = [
    { title: "Total Products", value: 120, color: "bg-blue-600" },
    { title: "Total Orders", value: 540, color: "bg-green-600" },
    { title: "Total Users", value: 320, color: "bg-purple-600" },
    { title: "Revenue", value: "₹ 8.5L", color: "bg-orange-600" },
  ];

  const recentOrders = [
    { id: "ORD-1001", customer: "Raman", amount: "₹ 79,999", status: "Delivered" },
    { id: "ORD-1002", customer: "Kiran", amount: "₹ 14,999", status: "Placed" },
    { id: "ORD-1003", customer: "Suresh", amount: "₹ 4,999", status: "Shipped" },
  ];

  const topProducts = [
    { id: 1, name: "iPhone 15", sales: 120, revenue: "₹ 95L" },
    { id: 2, name: "MacBook Pro", sales: 80, revenue: "₹ 1.2Cr" },
    { id: 3, name: "Headphones", sales: 200, revenue: "₹ 10L" },
  ];

  return (
    <PageContainer>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Manage your E-Commerce platform
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {stats.map((item) => (
          <div
            key={item.title}
            className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border dark:border-slate-700 p-6"
          >
            <div className={`w-12 h-12 rounded-xl ${item.color} mb-4`} />
            <h2 className="text-gray-500 dark:text-gray-400 text-sm">
              {item.title}
            </h2>
            <p className="text-3xl font-bold mt-2">{item.value}</p>
          </div>
        ))}
      </div>

      <RevenueSummary />
      <SalesChart />
      <CategorySalesChart />
      <RecentActivity />
      <LowStockProducts />

      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border dark:border-slate-700 overflow-x-auto mt-10">
        <div className="p-6 border-b dark:border-slate-700">
          <h2 className="text-2xl font-bold">Recent Orders</h2>
        </div>

        <table className="w-full min-w-[700px] text-left">
          <thead className="bg-slate-100 dark:bg-slate-800">
            <tr>
              <th className="p-4 text-slate-900 dark:text-slate-100">Order ID</th>
              <th className="p-4 text-slate-900 dark:text-slate-100">Customer</th>
              <th className="p-4 text-slate-900 dark:text-slate-100">Amount</th>
              <th className="p-4 text-slate-900 dark:text-slate-100">Status</th>
            </tr>
          </thead>

          <tbody>
            {recentOrders.map((order) => (
              <tr key={order.id} className="border-t dark:border-slate-700">
                <td className="p-4 font-medium text-slate-900 dark:text-slate-100">
                  {order.id}
                </td>
                <td className="p-4 text-slate-900 dark:text-slate-100">
                  {order.customer}
                </td>
                <td className="p-4 text-slate-900 dark:text-slate-100">
                  {order.amount}
                </td>
                <td className="p-4">
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border dark:border-slate-700 overflow-x-auto mt-10">
        <div className="p-6 border-b dark:border-slate-700">
          <h2 className="text-2xl font-bold">Top Selling Products</h2>
        </div>

        <table className="w-full min-w-[700px] text-left">
          <thead className="bg-slate-100 dark:bg-slate-800">
            <tr>
              <th className="p-4 text-slate-900 dark:text-slate-100">Product</th>
              <th className="p-4 text-slate-900 dark:text-slate-100">Units Sold</th>
              <th className="p-4 text-slate-900 dark:text-slate-100">Revenue</th>
            </tr>
          </thead>

          <tbody>
            {topProducts.map((product) => (
              <tr key={product.id} className="border-t dark:border-slate-700">
                <td className="p-4 font-medium text-slate-900 dark:text-slate-100">
                  {product.name}
                </td>
                <td className="p-4 text-slate-900 dark:text-slate-100">
                  {product.sales}
                </td>
                <td className="p-4 text-slate-900 dark:text-slate-100">
                  {product.revenue}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageContainer>
  );
};

export default AdminDashboardPage;