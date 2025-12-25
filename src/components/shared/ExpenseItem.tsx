'use client';

import React, { useState } from 'react';

import { formatCurrency, formatDate } from '@/src/lib/format';
import { useExpensesStore } from '@/src/store/useExpensesStore';
import { Expense } from '@/src/types/expense';
import { CATEGORIES } from '@/src/constants/categories';
import { Modal } from '../ui';
import { ExpenseForm } from './ExpenseForm';

interface Props {
	expense: Expense;
}

export const ExpenseItem: React.FC<Props> = ({ expense }) => {
	const removeExpense = useExpensesStore(state => state.removeExpense);

	const category = CATEGORIES.find(c => c.id === expense.category);

	const [isOpen, setIsOpen] = useState(false);

	const handleOpen = () => setIsOpen(true);
	const handleClose = () => setIsOpen(false);

	return (
		<>
			<li className='flex flex-col gap-1 cursor-pointer' onClick={handleOpen}>
				<div className='flex justify-between items-center'>
					<p>
						{formatDate(expense.date)} —{' '}
						<span className='font-bold'>{formatCurrency(expense.amount)}</span>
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

			<Modal title='Редактировать расход' isOpen={isOpen} onClose={handleClose}>
				<ExpenseForm expense={expense} />
			</Modal>
		</>
	);
};
