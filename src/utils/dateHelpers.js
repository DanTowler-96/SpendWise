// parseMonthKey - parses a `YYYY-MM` string into a date set to the 1st of that month
export function parseMonthKey(yyyyMm) {
    const [y, m] = yyyyMm.split("-");
    return new Date(Number(y), Number(m) - 1, 1);
}

// toMonthKey - converts a date object to a `YYYY-MM` string 
export function toMonthKey(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    return `${y}-${m}`;
}

// getMonthRange - returns an array of `YYYY-MM` strings for every month between startDate and endDate inclusive
export function getMonthRange(startDate, endDate) {
    const months = [];
    const current = new Date(startDate.getFullYear(), startDate.getMonth(), 1);
    const last = new Date(endDate.getFullYear(), endDate.getMonth(), 1);

    while (current <= last) {
        months.push(toMonthKey(current));
        current.setMonth(current.getMonth() + 1);
    }

    return months;
}
