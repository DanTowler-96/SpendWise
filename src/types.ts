// The shape of a single transaction
export interface Transaction {
    id: string;
    type: "income" | "expense";  // union type: only these two strings are valid
    category: string;
    amount: number;
    date: string;
    note: string;
}

// Filter options for the transaction list
export type FilterType = "all" | "income" | "expense";