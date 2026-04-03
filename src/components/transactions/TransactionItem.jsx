// renders single transaction row
// `isNew` prop triggers CSS highlight animation for newly added items
export default function TransactionItem({ t, onDelete, isNew }) {
    return (
        <li className={`transactionItem ${isNew ? "transactionItemNew" : ""}`}>
            <div className="transactionMeta">
                <div className="transactionTopLine">
                    <span
                      className={`badge ${
                        t.type === "income" ? "badgeIncome" : "badgeExpense"
                      }`}
                    >
                      {t.type.toUpperCase()}    
                    </span>
                    <span className="muted">{t.date}</span>
                    <span className="muted">.</span>{/* visual separator between date and category */}
                    <span>{t.category}</span>  
                </div>

                {t.note ? <div className="muted">{t.note}</div> : null}
            </div>

            <div className="transactionActions">
                <span className="amount">£{t.amount.toFixed(2)}</span>
                <button className="btn btnDanger" onClick={() => onDelete(t.id)} type="button">
                    Delete
                </button>
            </div>
        </li>
    );
}
