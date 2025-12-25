import React from 'react';

import { Input } from '../ui';
import { useExpensesStore } from '@/src/store/useExpensesStore';

export const AmountFilter: React.FC = () => {
	const { from, to } = useExpensesStore(state => state.amountFilter);
	const setAmountFilter = useExpensesStore(state => state.setAmountFilter);

	return (
		<div className='flex gap-2.5 items-center'>
			<span>От</span>
			<Input
				className='bg-white w-25'
				type='number'
				value={from ?? ''}
				onChange={e =>
					setAmountFilter({ from: Number(e.target.value) || undefined })
				}
			/>
			<span>До</span>
			<Input
				className='bg-white w-25'
				type='number'
				value={to ?? ''}
				onChange={e =>
					setAmountFilter({ to: Number(e.target.value) || undefined })
				}
			/>
		</div>
	);
};
