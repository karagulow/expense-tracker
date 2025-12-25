import React from 'react';

import { useExpensesStore } from '@/src/store/useExpensesStore';
import { ExpenseItem } from './ExpenseItem';

export const ExpenseList: React.FC = () => {
	const expenses = useExpensesStore(state => state.expenses);
	const dateFilter = useExpensesStore(state => state.dateFilter);
	const categoryFilter = useExpensesStore(state => state.categoryFilter);

	const filteredExpenses = expenses.filter(expense => {
		const { from, to } = dateFilter;
		const expenseDate = new Date(expense.date).getTime();

		if (from && expenseDate < new Date(from).getTime()) {
			return false;
		}

		if (to && expenseDate > new Date(to).getTime()) {
			return false;
		}

		if (
			categoryFilter.length > 0 &&
			!categoryFilter.includes(expense.category)
		) {
			return false;
		}

		return true;
	});

	const sortedExpenses = [...filteredExpenses].sort(
		(a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
	);

	return (
		<ul className='flex flex-col gap-2.5 p-5 bg-white border border-[#EFF3F6] rounded-2xl'>
			{sortedExpenses.length === 0 && (
				<p className='text-[#001a34]'>Нет расходов</p>
			)}

			{sortedExpenses.map((expense, index) => (
				<React.Fragment key={expense.id}>
					<ExpenseItem expense={expense} />

					{index < sortedExpenses.length - 1 && (
						<hr className='border-b-0 border-[#eff3f6]' />
					)}
				</React.Fragment>
			))}
		</ul>
	);
};
