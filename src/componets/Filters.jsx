function formatMonthLabel(ym) {
  const [year, month] = ym.split("-");
  const date = new Date(Number(year), Number(month) - 1, 1);
  return date.toLocaleDateString("en-IN", { month: "long", year: "numeric" });
}

export default function Filters({
  months,
  categories,
  selectedMonth,
  selectedCategory,
  onMonthChange,
  onCategoryChange,
  onClearFilters,
}) {
  const hasActiveFilter = selectedMonth !== "all" || selectedCategory !== "all";

  return (
    <section className="card filters-card" aria-label="Transaction Filters">
      <div className="filters-grid">
        <div className="form-group">
          <label htmlFor="filter-month">Filter by Month</label>
          <select
            id="filter-month"
            value={selectedMonth}
            onChange={(e) => onMonthChange(e.target.value)}
          >
            <option value="all">All Months</option>
            {months.map((ym) => (
              <option key={ym} value={ym}>
                {formatMonthLabel(ym)}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="filter-category">Filter by Category</label>
          <select
            id="filter-category"
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
          >
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {hasActiveFilter && (
          <div className="filter-reset">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClearFilters}
            >
              Reset
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
