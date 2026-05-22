import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const SalesChart = () => {
  const data = [
    { month: "Jan", sales: 120000 },
    { month: "Feb", sales: 180000 },
    { month: "Mar", sales: 150000 },
    { month: "Apr", sales: 220000 },
    { month: "May", sales: 300000 },
    { month: "Jun", sales: 260000 },
  ];

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border dark:border-slate-700 p-6 mt-10">
      <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-slate-100">
        Monthly Sales
      </h2>

      <div className="h-[320px] w-full">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="sales"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SalesChart;