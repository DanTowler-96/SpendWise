// Filter controls for the transaction list and charts
// Allows filtering by transaction type (income/expense/all) and by category
// Category options are derived dynamically from current filtered transactions
export default function Filters({
    filterType,
    setFilterType,
    filterCategory,
    setFilterCategory,
    categories,
}) {
    return (
        <div className="panel">
            <h2 className="sectionTitle">Filters</h2>

            <div className="filtersRow">
                <label htmlFor="filterType">
                    Type
                    <select 
                        id="filterType"
                        name="filterType"
                        value={filterType}
                        onChange={(e) => setFilterType(e.target.value)}
                    >    
                        <option value="all">All</option>
                        <option value="income">Income</option>
                        <option value="expense">Expense</option>
                    </select>
                </label>

                <label htmlFor="filterCategory">
                    Category
                    <select
                      id="filterCategory"
                      name="filterCategory"
                      value={filterCategory}
                      onChange={(e) => setFilterCategory(e.target.value)}
                    >
                      <option value="all">All</option>
                      {categories.map((c) => (
                        <option key={c} value={c}>
                            {c}
                        </option>
                      ))}    
                    </select>  
                </label>
            </div>
        </div>
    );
}

