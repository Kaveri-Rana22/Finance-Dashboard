function Insights({ transactions }) {
  const categoryTotals = {};

  transactions.forEach(t => {
    if (t.type === "expense") {
      categoryTotals[t.category] =
        (categoryTotals[t.category] || 0) + t.amount;
    }
  });

  const highest = Object.entries(categoryTotals).sort(
    (a, b) => b[1] - a[1]
  )[0];

 return (
  <div className="bg-gray-800 p-5 rounded-2xl shadow-lg border border-gray-700 mt-6">
    
    <h2 className="text-xl font-semibold text-white mb-2">
      Insights
    </h2>

   
    {highest ? (
      <p className="text-gray-300">
        Highest spending:{" "}
        <span className="font-bold text-white">{highest[0]}</span> (₹{highest[1]})
      </p>
    ) : (
      <p className="text-gray-400">No insights available</p>
    )}
    
  </div>
);
}

export default Insights;