import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Transaction } from "../../types";

interface MonthlyChartProps {
  transactions: Transaction[];
}

const INCOME_COLOR = "#4f46e5";
const EXPENSE_COLOR = "#06b6d4";

export default function MonthlyIncomeExpenseChart({ transactions }: MonthlyChartProps) {
  const byMonth = transactions.reduce<Record<string, { month: string; income: number; expenses: number }>>((acc, t) => {
    const monthKey = t.date.slice(0, 7);
    if (!acc[monthKey]) {
      acc[monthKey] = { month: monthKey, income: 0, expenses: 0 };
    }
    if (t.type === "income") acc[monthKey].income += t.amount;
    if (t.type === "expense") acc[monthKey].expenses += t.amount;
    return acc;
  }, {});

  const data = Object.values(byMonth).sort((a, b) => a.month.localeCompare(b.month)).slice(-6);

  if (data.length === 0) {
    return <p className="muted">No transactions yet — add some to see the chart.</p>;
  }

  return (
    <div className="chartWrap">
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={data} barGap={6}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" tick={{ fontSize: 12 }} angle={-25} textAnchor="end" height={60} />
          <YAxis />
          <Tooltip formatter={(value) => `$${Number(value).toFixed(2)}`} />
          <Legend />
          <Bar dataKey="income" name="Income" fill={INCOME_COLOR} radius={[6, 6, 0, 0]} />
          <Bar dataKey="expenses" name="Expenses" fill={EXPENSE_COLOR} radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}