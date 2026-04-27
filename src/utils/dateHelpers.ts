export function toMonthKey(date: Date | string): string {
    const d = new Date(date);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

export function parseMonthKey(key: string): { year: number; month: number } {
    const [year, month] = key.split("-").map(Number);
    return { year, month };
}

export function getMonthRange(monthKey: string): { start: Date; end: Date} {
    const { year, month } = parseMonthKey(monthKey);
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 0); // day 0 = last day of prev month
    return { start, end};
}
