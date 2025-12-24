export interface ExpenseFormValues {
	amount: number;
	category: string;
	description: string;
	date: string;
}

export interface Expense extends ExpenseFormValues {
	id: string;
	createdAt: string;
}
