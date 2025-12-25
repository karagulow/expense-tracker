import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Expense, ExpenseFormValues } from '@/src/types/expense';
import { v4 as uuidv4 } from 'uuid';

interface ExpensesState {
	expenses: Expense[];

	amountFilter: {
		from?: number;
		to?: number;
	};

	categoryFilter: string[];

	addExpense: (expense: ExpenseFormValues) => void;
	updateExpense: (id: string, expense: ExpenseFormValues) => void;
	removeExpense: (id: string) => void;

	setAmountFilter: (filter: { from?: number; to?: number }) => void;
	setCategoryFilter: (filter: string[]) => void;
}

export const useExpensesStore = create<ExpensesState>()(
	persist(
		set => ({
			expenses: [],
			amountFilter: {
				from: undefined,
				to: undefined,
			},
			categoryFilter: [],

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

			setAmountFilter: filter =>
				set(state => ({
					amountFilter: {
						...state.amountFilter,
						...filter,
					},
				})),

			setCategoryFilter: filter =>
				set(() => ({
					categoryFilter: filter,
				})),
		}),
		{
			name: 'expenses',
		}
	)
);
