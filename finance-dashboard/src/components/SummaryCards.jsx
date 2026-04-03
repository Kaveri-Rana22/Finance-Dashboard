function Card({ title, value, color }) {
  return (
    <div className="bg-gray-800 p-5 rounded-2xl shadow-lg border border-gray-700">
      <h3 className="text-gray-400 text-sm">{title}</h3>
      <p className={`text-2xl font-bold ${color}`}>₹{value}</p>
    </div>
  );
}

function SummaryCards({ transactions }) {
  const income = transactions
    .filter(t => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expense;

  return (
    <div className="mt-6">
      
      <h2 className="text-xl font-semibold text-white mb-2">
        Summary
      </h2>

      

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card title="Total Balance" value={balance} color="text-blue-400" />
        <Card title="Income" value={income} color="text-green-400" />
        <Card title="Expenses" value={expense} color="text-red-400" />
      </div>
    </div>
  );
}

export default SummaryCards;