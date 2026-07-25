import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  Tooltip,
} from "recharts";

const data = [
  { month: "Jan", leads: 12 },
  { month: "Feb", leads: 20 },
  { month: "Mar", leads: 31 },
  { month: "Apr", leads: 28 },
  { month: "May", leads: 42 },
];

const StatsChart = () => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mt-8">
      <h2 className="text-2xl font-bold mb-5">
        Lead Analytics
      </h2>

      <ResponsiveContainer
        width="100%"
        height={300}
      >
        <BarChart data={data}>
          <XAxis dataKey="month" />

          <Tooltip />

          <Bar
            dataKey="leads"
            fill="#4F46E5"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default StatsChart;