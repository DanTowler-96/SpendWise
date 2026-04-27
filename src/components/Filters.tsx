import { FilterType } from "../types";

interface FiltersProps {
  filterType: FilterType;
  setFilterType: (value: FilterType) => void;
  filterCategory: string;
  setFilterCategory: (value: string) => void;
  categories: string[];
}

export default function Filters({
  filterType,
  setFilterType,
  filterCategory,
  setFilterCategory,
  categories,
}: FiltersProps) {
  return (
    <div className="filters">
      <select
        id="filterType"
        name="filterType"
        value={filterType}
        onChange={(e) => setFilterType(e.target.value as FilterType)}
      >
        <option value="all">All</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <select
        id="filterCategory"
        name="filterCategory"
        value={filterCategory}
        onChange={(e) => setFilterCategory(e.target.value)}
      >
        <option value="all">All Categories</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>
    </div>
  );
}