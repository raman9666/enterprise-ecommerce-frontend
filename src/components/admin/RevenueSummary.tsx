const RevenueSummary = () => {
  const revenueData = [
    {
      title: "Today Revenue",
      value: "₹ 45,000",
    },
    {
      title: "This Week",
      value: "₹ 2.8L",
    },
    {
      title: "This Month",
      value: "₹ 8.5L",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
      {revenueData.map((item) => (
        <div
          key={item.title}
          className="bg-white rounded-2xl shadow-sm border p-6"
        >
          <p className="text-gray-500 text-sm">
            {item.title}
          </p>

          <h2 className="text-3xl font-bold mt-2 text-blue-600">
            {item.value}
          </h2>
        </div>
      ))}
    </div>
  );
};

export default RevenueSummary;