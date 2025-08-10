import React from "react";

export default function ListView({ numbers, sortList, sortOrder, onRemove, onReset }) {
  return (
    <div className="list-box">
      <div className="list-header">
        <h3>Numbers List</h3>
        <div>
          <button className="reset-btn" onClick={onReset}>Reset</button>
          <button className="sort-btn" onClick={sortList}>
            Sort {sortOrder === "asc" ? "↑" : "↓"}
          </button>
        </div>
      </div>

      <div className="list-items">
        {numbers.map((num, index) => (
          <div className="list-item" key={index}>
            <span>{num} <small>#{index + 1}</small></span>
            <button className="remove-btn" onClick={() => onRemove(index)}>×</button>
          </div>
        ))}
      </div>

      <div className="list-footer">
        Total numbers: {numbers.length}
      </div>
    </div>
  );
}
