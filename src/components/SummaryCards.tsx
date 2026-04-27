import { Transaction } from "../types";
import { formatCurrency } from "../utils/formatters";

interface SummaryCardsProps {
    transactions: Transaction[];
}

export default function SummaryCards({ transactions }: SummaryCardsProps) {
    const income = transactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);

    const expenses = transactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);
      
    const balance = income - expenses;
    
    return (
        <div className="summaryCards">
            <div className="card cardIncome">
                <h3 className="cardTitle">Income</h3>
                <p className="cardValue">{formatCurrency(income)}</p>
            </div>
            <div className="card cardExpense">
                <h3 className="cardTitle">Expenses</h3>
                <p className="cardValue">{formatCurrency(expenses)}</p>
            </div>
            <div className="card cardBalance">
                <h3 className="cardTitle">Balance</h3>
                <p className="cardValue">{formatCurrency(balance)}</p>
            </div>
        </div>
    );
}