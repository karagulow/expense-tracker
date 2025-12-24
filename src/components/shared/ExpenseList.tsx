import React from 'react';

import { formatCurrency, formatDate } from '@/src/lib/format';
import { useExpensesStore } from '@/src/store/useExpensesStore';
import { CATEGORIES } from '@/src/constants/categories';

export const ExpenseList: React.FC = () => {
	const expenses = useExpensesStore(state => state.expenses);
	const removeExpense = useExpensesStore(state => state.removeExpense);

	const sortedExpenses = [...expenses].sort(
		(a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
	);

	return (
		<ul className='flex flex-col gap-2.5 p-5 bg-white border border-[#EFF3F6] rounded-2xl'>
			{sortedExpenses.length === 0 && (
				<p className='text-[#001a34]'>Нет расходов</p>
			)}

			{sortedExpenses.map((expense, index) => {
				const category = CATEGORIES.find(c => c.id === expense.category);

				return (
					<React.Fragment key={expense.id}>
						<li className='flex flex-col gap-1 cursor-pointer'>
							<div className='flex justify-between items-center'>
								<p>
									{formatDate(expense.date)} —{' '}
									<span className='font-bold'>
										{formatCurrency(expense.amount)}
									</span>
								</p>
								<button
									className='cursor-pointer'
									type='button'
									onClick={() => removeExpense(expense.id)}
								>
									<img
										className='opacity-50 hover:opacity-100'
										src='/delete.svg'
										alt='Delete'
									/>
								</button>
							</div>

							<p>
								{category?.name}:{' '}
								<span className='opacity-50'>{expense.description}</span>
							</p>
						</li>
						{index < sortedExpenses.length - 1 && (
							<hr className='border-b-0 border-[#eff3f6]' />
						)}
					</React.Fragment>
				);
			})}
		</ul>
	);
};
