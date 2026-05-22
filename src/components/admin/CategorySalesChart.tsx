import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const CategorySalesChart = () => {
  const data = [
    {
      category: "Mobiles",
      sales: 250,
    },
    {
      category: "Laptops",
      sales: 120,
    },
    {
      category: "Accessories",
      sales: 350,
    },
  ];

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border dark:border-slate-700 p-6 mt-10">
      <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-slate-100">
        Category Wise Sales
      </h2>

      <div className="h-[320px] w-full">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="category" />

            <YAxis />

            <Tooltip />

            <Bar dataKey="sales" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default CategorySalesChart;