import React from "react";

export default function FilterButton({ name, label, isPressed, onSelect }) {
  return (
    <button className="filter-button" type="button" aria-pressed={isPressed}
      onClick={() => onSelect(name)}>
      {label}
    </button>
  );
}
