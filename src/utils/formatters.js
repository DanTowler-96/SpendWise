// formatCurrency - formats a number as a compact GBP string
export function formatCurrency(value) {
    const n = Number(value);

    if (n >= 1000) {
        const k = n / 1000;
        const rounded = Number.isInteger(k) ? k.toFixed(0) : k.toFixed(1);
        return `£${rounded}k`;
    }

    return `£${n.toFixed(0)}`;
}

// formatMonthLabel - converts a `YYYY-MM` key to a human readable label 
export function formatMonthLabel(yyyyMm) {
    const [y, m] = yyyyMm.split("-");
    const date = new Date(Number(y), Number(m) - 1, 1);

    return date.toLocaleString(undefined, {
      month: "short",
      year: "numeric",
    });
}
