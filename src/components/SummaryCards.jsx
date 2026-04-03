// Displays 3 summary cards: total income, total expenses and current balance
// All values reflect the currently filtered transactions
//
// toFixed(2) - display as £ with 2dp
export default function SummaryCards({ totalIncome, totalExpenses, balance }) {
    return (
        <div className="summaryCards">
            <div className="card cardIncome">
                <h3 className="cardTitle">Income</h3>
                <p className="cardValue">£{totalIncome.toFixed(2)}</p>
            </div>

            <div className="card cardExpense">
                <h3 className="cardTitle">Expenses</h3>
                <p className="cardValue">£{totalExpenses.toFixed(2)}</p>
            </div>

            <div className="card cardBalance">
                <h3 className="cardTitle">Balance</h3>
                <p className="cardValue">£{balance.toFixed(2)}</p>
            </div>
        </div>
    );
}
