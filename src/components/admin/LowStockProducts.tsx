const LowStockProducts = () => {
  const lowStockItems = [
    {
      id: 1,
      name: "iPhone 15",
      stock: 2,
    },
    {
      id: 2,
      name: "MacBook Pro",
      stock: 1,
    },
    {
      id: 3,
      name: "Smart Watch",
      stock: 3,
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm border p-6 mt-10">
      <h2 className="text-2xl font-bold mb-6">
        Low Stock Alerts
      </h2>

      <div className="space-y-4">
        {lowStockItems.map((item) => (
          <div
            key={item.id}
            className="flex justify-between items-center border rounded-xl p-4"
          >
            <div>
              <p className="font-semibold">
                {item.name}
              </p>

              <p className="text-sm text-gray-500">
                Product stock is running low
              </p>
            </div>

            <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
              {item.stock} left
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LowStockProducts;