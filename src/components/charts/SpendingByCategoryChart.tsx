import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Transaction } from "../../types";

interface SpendingByCategoryChartProps {
  transactions: Transaction[];
}

const COLORS = ["#4f46e5", "#06b6d4", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

export default function SpendingByCategoryChart({ transactions }: SpendingByCategoryChartProps) {
  const expenses = transactions.filter((t) => t.type === "expense");

  const totalsByCategory = expenses.reduce<Record<string, number>>((acc, t) => {
    acc[t.category] = (acc[t.category] ?? 0) + t.amount;
    return acc;
  }, {});

  const data = Object.entries(totalsByCategory).map(([name, value], index) => ({
    name,
    value: Number(value.toFixed(2)),
    fill: COLORS[index % COLORS.length],
  }));

  if (data.length === 0) {
    return <p className="muted">No expenses yet — add an expense to see the chart.</p>;
  }

  return (
    <div className="chartWrap">
      <ResponsiveContainer width="100%" height={320}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" outerRadius={90}>
            {data.map((entry, index) => (
              <Cell key={index} fill={entry.fill} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => [`$${Number(value).toFixed(2)}`, "Amount"]} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}