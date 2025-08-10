import React, { useState } from "react";
import Counter from "./components/Counter";
import ListView from "./components/ListView";
import "./App.css";

export default function App() {
  const [numbers, setNumbers] = useState([]);
  const [sortOrder, setSortOrder] = useState("desc");

  const handleAdd = (num) => {
    setNumbers((prev) => [num, ...prev]);
  };

  const handleRemove = (index) => {
    setNumbers((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSort = () => {
    const sorted = [...numbers].sort((a, b) =>
      sortOrder === "asc" ? b - a : a - b
    );
    setNumbers(sorted);
    setSortOrder(sortOrder === "asc" ? "desc" : "asc");
  };

  const handleReset = () => {
    setNumbers([]);
  };

  return (
    <div className="app">
      <h1>Counter & List App</h1>
      <Counter onAdd={handleAdd} />
      <ListView
        numbers={numbers}
        sortList={handleSort}
        sortOrder={sortOrder}
        onRemove={handleRemove}
        onReset={handleReset}
      />
    </div>
  );
}
