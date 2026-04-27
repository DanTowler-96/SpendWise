import { Transaction } from "../../types";
import { formatCurrency } from "../../utils/formatters";

interface TransactionItemProps {
  transaction: Transaction;
  onDelete: (id: string) => void;
}

export default function TransactionItem({ transaction, onDelete }: TransactionItemProps) {
  return (
    <li className="transactionItem">
      <div className="transactionMeta">
        <div className="transactionTopLine">
          <span className={`badge ${transaction.type === "income" ? "badgeIncome" : "badgeExpense"}`}>
            {transaction.type.toUpperCase()}
          </span>
          <span className="muted">{transaction.date}</span>
          <span className="muted">·</span>
          <span>{transaction.category}</span>
        </div>
        {transaction.note ? <div className="muted">{transaction.note}</div> : null}
      </div>

      <div className="transactionActions">
        <span className="amount">{formatCurrency(transaction.amount)}</span>
        <button className="btn btnDanger" onClick={() => onDelete(transaction.id)} type="button">
          Delete
        </button>
      </div>
    </li>
  );
}