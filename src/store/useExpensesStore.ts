import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Expense, ExpenseFormValues } from '@/src/types/expense';
import { v4 as uuidv4 } from 'uuid';

interface ExpensesState {
	expenses: Expense[];
	addExpense: (expense: ExpenseFormValues) => void;
	updateExpense: (id: string, expense: ExpenseFormValues) => void;
	removeExpense: (id: string) => void;
}

export const useExpensesStore = create<ExpensesState>()(
	persist(
		set => ({
			expenses: [],

			addExpense: data =>
				set(state => ({
					expenses: [
						{
							...data,
							id: uuidv4(),
							createdAt: new Date().toISOString(),
						},
						...state.expenses,
					],
				})),

			updateExpense: (id, data) =>
				set(state => ({
					expenses: state.expenses.map(e =>
						e.id === id ? { ...e, ...data } : e
					),
				})),

			removeExpense: id =>
				set(state => ({
					expenses: state.expenses.filter(e => e.id !== id),
				})),
		}),
		{
			name: 'expenses',
		}
	)
);
