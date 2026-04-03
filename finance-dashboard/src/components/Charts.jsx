import { LineChart, Line, PieChart, Pie, Tooltip } from "recharts";

function Charts({ transactions }) {
  const lineData = transactions.map(t => ({
    date: t.date,
    amount: t.amount
  }));

  const categoryMap = {};
  transactions.forEach(t => {
    if (t.type === "expense") {
      categoryMap[t.category] =
        (categoryMap[t.category] || 0) + t.amount;
    }
  });

  const pieData = Object.keys(categoryMap).map(key => ({
    name: key,
    value: categoryMap[key]
  }));

return (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

    {/* Line Chart */}
    <div className="bg-gray-800 p-4 rounded-2xl shadow-lg border border-gray-700">
      
      <h3 className="text-lg font-semibold text-white mb-2">
        Balance Trend
      </h3>

      

      <LineChart width={300} height={200} data={lineData}>
        <Line type="monotone" dataKey="amount" stroke="#60a5fa" strokeWidth={2} />
        <Tooltip />
      </LineChart>
    </div>

    {/* Pie Chart */}
    <div className="bg-gray-800 p-4 rounded-2xl shadow-lg border border-gray-700">
      
      <h3 className="text-lg font-semibold text-white mb-2">
        Spending Breakdown
      </h3>

      

      <PieChart width={300} height={200}>
        <Pie
          data={pieData}
          dataKey="value"
          nameKey="name"
          fill="#34d399"
        />
        <Tooltip />
      </PieChart>
    </div>

  </div>
);
}

export default Charts;