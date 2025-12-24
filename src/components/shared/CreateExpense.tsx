'use client';

import React, { useState } from 'react';

import { Button, Modal } from '../ui';
import { ExpenseForm } from './ExpenseForm';

export const CreateExpense: React.FC = () => {
	const [isOpen, setIsOpen] = useState(false);

	const handleOpen = () => setIsOpen(true);
	const handleClose = () => setIsOpen(false);

	return (
		<>
			<Button
				className='fixed bottom-5 right-5 md:bottom-10 md:right-10 w-fit shadow-lg'
				onClick={handleOpen}
			>
				<img src='/plus.svg' alt='Plus' />
			</Button>

			<Modal title='Добавить расход' isOpen={isOpen} onClose={handleClose}>
				<ExpenseForm />
			</Modal>
		</>
	);
};
