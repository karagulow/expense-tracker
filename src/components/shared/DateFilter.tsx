import React from 'react';

import { Input } from '../ui';
import { useExpensesStore } from '@/src/store/useExpensesStore';

export const DateFilter: React.FC = () => {
	const { from, to } = useExpensesStore(state => state.dateFilter);
	const setDateFilter = useExpensesStore(state => state.setDateFilter);

	return (
		<div className='flex gap-2.5 items-center'>
			<Input
				className='bg-white'
				type='date'
				value={from ?? ''}
				onChange={e => setDateFilter({ from: e.target.value || undefined })}
			/>
			<span>—</span>
			<Input
				className='bg-white'
				type='date'
				value={to ?? ''}
				onChange={e => setDateFilter({ to: e.target.value || undefined })}
			/>
		</div>
	);
};
