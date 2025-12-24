import React from 'react';

import { formatCurrency, formatDate } from '@/src/lib/format';

const expenseData = [
	{
		id: 'a1b2c3d4',
		amount: 650,
		category: {
			id: 'food',
			name: 'Еда',
		},
		description: 'Обед в кафе',
		date: '2024-12-22',
		createdAt: '2024-12-22T12:30:00.000Z',
	},
	{
		id: 'e5f6g7h8',
		amount: 100,
		category: {
			id: 'transport',
			name: 'Транспорт',
		},
		description: 'Метро',
		date: '2024-12-21',
		createdAt: '2024-12-21T09:15:00.000Z',
	},
];

export const ExpenseList: React.FC = () => {
	return (
		<ul className='flex flex-col gap-2.5 p-5 bg-white border border-[#EFF3F6] rounded-2xl'>
			{expenseData.map((expense, index) => (
				<React.Fragment key={expense.id}>
					<li className='flex flex-col gap-1 cursor-pointer'>
						<div className='flex justify-between items-center'>
							<p>
								{formatDate(expense.date)} —{' '}
								<span className='font-bold'>
									{formatCurrency(expense.amount)}
								</span>
							</p>
							<button className='cursor-pointer' type='button'>
								<img
									className='opacity-50 hover:opacity-100'
									src='/delete.svg'
									alt='Delete'
								/>
							</button>
						</div>

						<p>
							{expense.category.name}:{' '}
							<span className='opacity-50'>{expense.description}</span>
						</p>
					</li>
					{index < expenseData.length - 1 && (
						<hr className='border-b-0 border-[#eff3f6]' />
					)}
				</React.Fragment>
			))}
		</ul>
	);
};
