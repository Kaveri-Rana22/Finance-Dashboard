function Transactions({
  transactions,
  filter,
  setFilter,
  search,
  setSearch,
  role,
  setTransactions
}) {
  let filtered = transactions;

  if (filter !== "all") {
    filtered = filtered.filter(t => t.type === filter);
  }

  filtered = filtered.filter(t =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  const addTransaction = () => {
    const newTx = {
      id: Date.now(),
      date: "2026-03-10",
      amount: 1000,
      category: "Misc",
      type: "expense"
    };
    setTransactions([...transactions, newTx]);
  };

return (
  <div className="bg-gray-800 p-5 rounded-2xl shadow-lg border border-gray-700 mt-6">
    
    <h2 className="text-xl font-semibold text-white mb-2">
      Transactions
    </h2>

   

    <div className="flex flex-col md:flex-row gap-3 mb-4">
      
      <input
        className="bg-gray-700 text-white border border-gray-600 p-2 rounded-lg w-full placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Search category"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        className="bg-gray-700 text-white border border-gray-600 p-2 rounded-lg focus:outline-none"
        onChange={(e) => setFilter(e.target.value)}
      >
        <option value="all">All</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      {role === "admin" && (
        <button
          onClick={addTransaction}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
        >
          Add
        </button>
      )}
    </div>

    {filtered.length === 0 ? (
      <p className="text-gray-400">No transactions found</p>
    ) : (
      filtered.map(t => (
        <div
          key={t.id}
          className="flex justify-between items-center border-b border-gray-700 py-2 text-sm text-gray-300"
        >
          <span>{t.date}</span>
          <span>{t.category}</span>

          <span className={t.type === "income" ? "text-green-400 font-semibold" : "text-red-400 font-semibold"}>
            ₹{t.amount}
          </span>

          <span className="capitalize">{t.type}</span>
        </div>
      ))
    )}
    
  </div>
);
}

export default Transactions;