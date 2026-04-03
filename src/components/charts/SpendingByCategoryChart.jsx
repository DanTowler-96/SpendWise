import {
    PieChart,
    Pie,
    Tooltip,
    ResponsiveContainer,
    Legend,
} from "recharts";

// colour pallete cycles through categories using modulo if there are more than 6
const COLORS = [
    "#4f46e5",
    "#06b6d4",
    "#10b981",
    "#f59e0b",
    "#ef4444",
    "#8b5cf6",
];

// pie chart showing breakdown of expenses across categories 
// only renders expense transactions, income is excluded
export default function SpendingByCategoryChart({ transactions, chartTextColor, chartTooltipBg, chartTooltipBorder }) {
    const expenses = transactions.filter((t) => t.type === "expense");

    // aggregate expense amounts by category name
    const totalsByCategory = expenses.reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
    }, {});

    const data = Object.entries(totalsByCategory).map(([category, total], index) => ({
        name: category,
        value: Number(total.toFixed(2)),
        fill: COLORS[index % COLORS.length],
    }));

    if (data.length === 0) {
        return (
            <div className="panel">
                <h2>Spending by Category</h2>
                <p className="muted">No expenses yet - add an expense to see the chart</p>
            </div>
        );
    }

    return (
        <div className="panel">
            <h2>Spending by Category</h2>
            <p className="panelSubtitle">
                Breakdown of filtered expense categories.
            </p>

            <div className="chartWrap">
                <ResponsiveContainer width ="100%" height={360}>
                    <PieChart>
                        <Pie
                          data={data}
                          dataKey="value"
                          nameKey="name"
                          outerRadius={90}
                          label={({ payload, percent }) =>
                            `${payload.name} ${(percent * 100).toFixed(0)}%`
                          }
                        />

                        <Tooltip
                          formatter={(value) => [`£${Number(value).toFixed(2)}`, "Amount"]}
                          contentStyle={{
                            backgroundColor: chartTooltipBg,
                            border: `1px solid ${chartTooltipBorder}`,
                            borderRadius: "12px",
                            color: chartTextColor,
                          }}
                          itemStyle={{ color: chartTextColor }}
                          labelStyle={{ color: chartTextColor }}
                        />
                        <Legend wrapperStyle={{ color: chartTextColor }} />   
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}

