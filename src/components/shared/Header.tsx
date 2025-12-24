import React from 'react';
import Link from 'next/link';

import { Container } from '../ui';

export const Header: React.FC = () => {
	return (
		<div className='w-full bg-white border-b border-[#EFF3F6] py-2.5'>
			<Container>
				<div className='flex justify-between items-center'>
					<div className='flex items-center gap-2.5'>
						<img className='size-6' src='/logo.png' alt='Logo' />
						<span className='font-semibold text-[18px]'>Expense Tracker</span>
					</div>

					<Link
						href='https://github.com/karagulow'
						target='_blank'
						rel='noopener noreferrer'
					>
						<img src='/github.svg' alt='GitHub' />
					</Link>
				</div>
			</Container>
		</div>
	);
};
