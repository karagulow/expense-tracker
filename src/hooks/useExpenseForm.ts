'use client';

import { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';

import { ExpenseFormValues } from '@/src/types/expense';
import { expenseFormValidation } from '../validations/expenseForm';

export const useExpenseForm = (expense?: ExpenseFormValues) => {
	const amountRef = useRef<HTMLInputElement | null>(null);

	const form = useForm<ExpenseFormValues>({
		mode: 'all',
		defaultValues: expense,
	});

	const { register, handleSubmit, formState, reset } = form;

	const { ref: amountRegisterRef, ...amountRegister } = register(
		'amount',
		expenseFormValidation.amount
	);

	useEffect(() => {
		if (!expense) {
			amountRef.current?.focus();
		}
	}, [expense]);

	const focusAmount = () => {
		amountRef.current?.focus();
	};

	useEffect(() => {
		if (expense) {
			reset(expense);
		}
	}, [expense, reset]);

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
