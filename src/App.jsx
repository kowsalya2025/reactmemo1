import { useState, useMemo } from "react";

export default function App() {
  const [query, setQuery] = useState("");

  const items = [
    "Apple",
    "Banana",
    "Orange",
    "Grapes",
    "Pineapple",
    "Mango",
    "Watermelon",
    "Strawberry",
    "Blueberry",
    "Papaya",
  ];

  // ✅ useMemo to avoid recalculating filter unless query or items change
  const filteredItems = useMemo(() => {
    console.log("Filtering items..."); // For debugging
    return items.filter((item) =>
      item.toLowerCase().includes(query.toLowerCase())
    );
  }, [query, items]);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold mb-6">🔍 List Filtering</h1>

      <input
        type="text"
        placeholder="Type to filter..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="px-4 py-2 mb-6 w-64 rounded-xl text-black outline-none focus:ring-2 focus:ring-blue-400"
      />

      <ul className="space-y-2 text-lg">
        {filteredItems.length > 0 ? (
          filteredItems.map((item, index) => (
            <li
              key={index}
              className="bg-gray-800 px-4 py-2 rounded-lg shadow-md hover:bg-gray-700 transition"
            >
              {item}
            </li>
          ))
        ) : (
          <p className="text-gray-400">No items found.</p>
        )}
      </ul>
    </div>
  );
}

