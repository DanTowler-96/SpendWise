import { useState } from "react";
import { Transaction } from "../../types";

interface TransactionFormProps {
  onAdd: (transaction: Transaction) => void;
  categories: string[];
}

export default function TransactionForm({ onAdd, categories }: TransactionFormProps) {
  const [type, setType] = useState<"income" | "expense">("expense");
  const [category, setCategory] = useState<string>(categories[0] ?? "");
  const [amount, setAmount] = useState<string>("");
  const [date, setDate] = useState<string>(new Date().toISOString().split("T")[0]);
  const [note, setNote] = useState<string>("");

  const handleSubmit = (): void => {
    const parsedAmount = parseFloat(amount);
    if (!parsedAmount || parsedAmount <= 0) return;

    const newTransaction: Transaction = {
      id: crypto.randomUUID(),
      type,
      category,
      amount: parsedAmount,
      date,
      note,
    };

    onAdd(newTransaction);
    setAmount("");
    setNote("");
  };

  return (
    <div className="form">
      <label htmlFor="type">Type</label>
      <select id="type" name="type" value={type} onChange={(e) => setType(e.target.value as "income" | "expense")}>
        <option value="expense">Expense</option>
        <option value="income">Income</option>
      </select>

      <label htmlFor="category">Category</label>
      <select id="category" name="category" value={category} onChange={(e) => setCategory(e.target.value)}>
        {categories.map((cat) => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>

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

      <label htmlFor="note">Note (optional)</label>
      <input
        id="note"
        name="note"
        type="text"
        placeholder="Optional note"
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />

      <button className="btn btnPrimary" onClick={handleSubmit} type="button">
        Add Transaction
      </button>
    </div>
  );
}