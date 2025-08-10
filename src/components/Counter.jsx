import React, { useState } from "react";

export default function Counter({ onAdd }) {
  const [count, setCount] = useState(0);

  const increment = () => setCount((prev) => prev + 1);
  const decrement = () => setCount((prev) => (prev > 0 ? prev - 1 : 0));

  const addToList = () => {
    if (count > 0) {
      onAdd(count);
      setCount(0);
    }
  };

  return (
    <div className="counter-box">
      <h3>Counter</h3>
      <div className="counter-controls">
        <button onClick={decrement}>−</button>
        <span className="count">{count}</span>
        <button onClick={increment}>+</button>
      </div>
      <button
        className="add-btn"
        onClick={addToList}
        disabled={count === 0}
      >
        Add to List
      </button>
    </div>
  );
}
