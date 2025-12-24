'use client';

import { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';

import { ExpenseFormValues } from '@/src/types/expense';
import { expenseFormValidation } from '../validations/expenseForm';

export const useExpenseForm = () => {
	const amountRef = useRef<HTMLInputElement | null>(null);

	const form = useForm<ExpenseFormValues>({
		mode: 'all',
	});

	const { register, handleSubmit, formState, reset } = form;

	const { ref: amountRegisterRef, ...amountRegister } = register(
		'amount',
		expenseFormValidation.amount
	);

	useEffect(() => {
		amountRef.current?.focus();
	}, []);

	const focusAmount = () => {
		amountRef.current?.focus();
	};

	return {
		form,
		handleSubmit,
		reset,
		formState,
		amountRegister,
		amountRegisterRef,
		amountRef,
		focusAmount,
		register,
	};
};
