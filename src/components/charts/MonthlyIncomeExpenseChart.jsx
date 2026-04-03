import { formatCurrency, formatMonthLabel } from "../../utils/formatters";
import { parseMonthKey, toMonthKey, getMonthRange } from "../../utils/dateHelpers";

import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    Legend,
    CartesianGrid,
} from "recharts";

const INCOME_COLOR = "#4f46e5";
const EXPENSE_COLOR = "#06b6d4";

// grouped bar chart showing income vs expenses per month for the last 6 months
// respects active filters, only filtered transactions are charted
export default function MonthlyIncomeExpenseChart({ transactions, chartTextColor, chartGridColor, chartTooltipBg, chartTooltipBorder, }) {
    // group transactions by YYY-MM key, accumulating income and expense totals
    const byMonth = transactions.reduce((acc, t) => {
        const monthKey = t.date.slice(0,7);

        if (!acc[monthKey]) {
            acc[monthKey] = { month: monthKey, income: 0, expenses: 0 };
        }

        if (t.type === "income") acc[monthKey].income += t.amount;
        if (t.type === "expense") acc[monthKey].expenses += t.amount;

        return acc;
    }, {});

    const existingMonths = Object.keys(byMonth).sort((a, b) => a.localeCompare(b));
    // if there are no transactions at all, show a placeholder message
    if (existingMonths.length === 0) {
        return (
            <div className="panel">
                <h2>Income vs Expenses by Month</h2>
                <p className="muted">No transactions yet - add some to see the chart.</p>
            </div>
        );
    }

    const start = parseMonthKey(existingMonths[0]);
    const end = parseMonthKey(existingMonths[existingMonths.length - 1]);
    const allMonths = getMonthRange(start, end);
    // limit display to the 6 most recent months to keep chart readable
    const lastSixMonths = allMonths.slice(-6);

    const data = lastSixMonths.map((monthKey) => {
        const entry = byMonth[monthKey];
        return entry
          ? {
              month: monthKey,
              income: Number(entry.income.toFixed(2)),
              expenses: Number(entry.expenses.toFixed(2)),
            }
          : { month: monthKey, income: 0, expenses: 0 };
    });

    return (
        <div className="panel">
            <h2>Income vs Expenses by Month</h2>
            <p className="panelSubtitle">
                Last 6 months of filtered income and expenses.
            </p>

            <div className="chartWrap">
                <ResponsiveContainer width="100%" height={360}>
                    <BarChart data={data} barGap={6}>
                        <CartesianGrid strokeDasharray="3 3" stroke={chartGridColor} />
                        <XAxis
                          dataKey="month"
                          tickFormatter={formatMonthLabel}
                          interval={0}
                          angle={-25}
                          textAnchor="end"
                          height={60}
                          tick={{ fontSize: 12, fill: chartTextColor }}
                          axisLine={{ stroke: chartGridColor }}
                          tickLine={{ stroke: chartGridColor }} 
                        />
                        <YAxis 
                          tickFormatter={formatCurrency}
                          tick={{ fill: chartTextColor }}
                          axisLine={{ stroke: chartGridColor }}
                          tickLine={{ stroke: chartGridColor }} 
                        />

                        <Tooltip
                          formatter={(value) => `£${Number(value).toFixed(2)}`}
                          labelFormatter={(label) => formatMonthLabel(label)}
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

                        <Bar dataKey="income" name="Income" fill={INCOME_COLOR} radius={[6, 6, 0, 0]} />
                        <Bar dataKey="expenses" name="Expenses" fill={EXPENSE_COLOR} radius={[6, 6, 0, 0]}/>  
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}

