import TransactionItem from "./TransactionItem";

export default function TransactionList({ transactions, onDelete, newTransactionId }) {
    if (transactions.length === 0) {
        return <p className="muted">No transactions yet. Add one below</p>;
    }

    return (
        <ul>
            {[...transactions]
            // sort descending by date so newest transaction sppears first //
              .sort((a, b) => b.date.localeCompare(a.date))
              .map((t) => (
                <TransactionItem key={t.id} t={t} onDelete={onDelete} isNew={t.id === newTransactionId} />   
              ))}
        </ul>
    );
}

