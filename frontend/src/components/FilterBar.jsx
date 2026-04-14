function FilterBar({ status, setStatus, options = ["Pending", "Approved", "Rejected"] }) {
  return (
    <div className="filter-bar">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          className={status === option ? "filter-chip active" : "filter-chip"}
          onClick={() => setStatus(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export default FilterBar;
