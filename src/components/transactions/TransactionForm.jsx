import { useState } from "react";

export default function TransactionForm({ onAdd }) {
    const [type, setType] = useState("expense");
    const [category, setCategory] = useState("");
    const [amount, setAmount] = useState("");
    const [date, setDate] = useState("");
    const [note, setNote] = useState("");

    // validates required fields, constructs new transaction object with a UUID, calls onAdd then resets the form fields
    function handleSubmit(e) {
        e.preventDefault();
        
        if (!category || !amount || !date) return;

        const newTransaction = {
            id: crypto.randomUUID(),
            type,
            category,
            amount: Number(amount),
            date,
            note,
        };

        onAdd(newTransaction);

        setCategory("");
        setAmount("");
        setDate("");
        setNote("");
    }

    // type intentionally not reset, persists user's last selection
    return (
        <form onSubmit={handleSubmit} className="form">
            <label htmlFor="type">Type</label>
            <select
                id="type"
                name="type"
                value={type}
                onChange={(e) => setType(e.target.value)}
            >    
                <option value="expense">Expense</option>
                <option value="income">Income</option>
            </select>

            <label htmlFor="category">Category</label>
            <input 
                id="category"
                name="category"
                type="text"
                placeholder="e.g. Groceries"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
            />

            <label htmlFor="amount">Amount</label>
            <input
                id="amount"
                name="amount"
                type="number"
                step="0.01"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
            />  

            <label htmlFor="date">Date</label>
            <input 
                id="date"
                name="date"
                type="date" 
                value={date} 
                onChange={(e) => setDate(e.target.value)} 
            />

            <label htmlFor="note">Note (Optional)</label>
            <input
                id="note"
                name="note"
                type="text"
                placeholder="Optional note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
            />  

            <button className="btn btnPrimary" type="submit">
                Add transaction
            </button>
        </form>
    );
}