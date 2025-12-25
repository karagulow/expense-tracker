'use client';

import { AmountFilter, ExpenseList, Summary } from '@/src/components/shared';

export default function Home() {
	return (
		<div className='grid grid-cols-1 sm:grid-cols-[300px_1fr] md:grid-cols-[360px_1fr] gap-4'>
			<Summary />

			<div className='flex flex-col gap-4'>
				<AmountFilter />
				<ExpenseList />
			</div>
		</div>
	);
}
