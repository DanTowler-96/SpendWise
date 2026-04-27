// formatCurrency - formats a number as a compact GBP string
export function formatCurrency(amount: number): string {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    }).format(amount);
}

// formatMonthLabel - converts a `YYYY-MM` key to a human readable label 
export function formatMonthLabel(monthKey: string): string {
    const [year, month] = monthKey.split("-").map(Number);
    const date = new Date(year, month - 1);
    return date.toLocaleString("default", { month: "long", year: "numeric" });
}
