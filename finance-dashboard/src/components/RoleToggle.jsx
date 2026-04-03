function RoleToggle({ role, setRole }) {
  return (
    <div className="flex justify-center mt-4">
      
      <div className="bg-gray-800 border border-gray-700 rounded-2xl p-2 flex gap-2 shadow-lg">
        
        <button
          onClick={() => setRole("viewer")}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
            role === "viewer"
              ? "bg-blue-500 text-white"
              : "text-gray-300 hover:bg-gray-700"
          }`}
        >
          Viewer
        </button>

        <button
          onClick={() => setRole("admin")}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
            role === "admin"
              ? "bg-green-500 text-white"
              : "text-gray-300 hover:bg-gray-700"
          }`}
        >
          Admin
        </button>

      </div>

    </div>
  );
}

export default RoleToggle;