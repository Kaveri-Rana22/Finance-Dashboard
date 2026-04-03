import { useState } from "react";
import { transactionsData } from "./data/data";
import SummaryCards from "./components/SummaryCards";
import Transactions from "./components/Transactions";
import Charts from "./components/Charts";
import Insights from "./components/Insights";
import RoleToggle from "./components/RoleToggle";

function App() {
  const [transactions, setTransactions] = useState(transactionsData);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("viewer");

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-6 text-white">
    <h1 className="text-4xl font-bold text-center mb-6 bg-gradient-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text">
  Finance Dashboard
</h1>

      <RoleToggle role={role} setRole={setRole} />

      <SummaryCards transactions={transactions} />

      <Charts transactions={transactions} />

      <Insights transactions={transactions} />

      <Transactions
        transactions={transactions}
        filter={filter}
        setFilter={setFilter}
        search={search}
        setSearch={setSearch}
        role={role}
        setTransactions={setTransactions}
      />
    </div>
  );
}

export default App;