'use client';

import React from 'react';

import { Button, Input, Select, Textarea } from '../ui';

import { CATEGORIES } from '@/src/constants/categories';
import { Expense, ExpenseFormValues } from '@/src/types/expense';
import { useExpenseForm } from '@/src/hooks/useExpenseForm';
import { useExpensesStore } from '@/src/store/useExpensesStore';
import { expenseFormValidation } from '@/src/validations/expenseForm';

interface Props {
	expense?: Expense;
}

export const ExpenseForm: React.FC<Props> = ({ expense }) => {
	const addExpense = useExpensesStore(state => state.addExpense);
	const updateExpense = useExpensesStore(state => state.updateExpense);

	const {
		register,
		handleSubmit,
		formState: { errors, isValid, isDirty },
		reset,
		focusAmount,
		amountRegister,
		amountRegisterRef,
		amountRef,
	} = useExpenseForm(expense);

	const onSubmit = (data: ExpenseFormValues) => {
		if (expense) {
			updateExpense(expense.id, data);
		} else {
			addExpense(data);
			reset();
			focusAmount();
		}
	};

	const today = new Date().toISOString().split('T')[0];

	return (
		<form
			onSubmit={handleSubmit(onSubmit)}
			className='flex flex-col gap-4 h-full'
		>
			<div className='flex flex-col gap-4 h-full'>
				<Input
					label='Сумма'
					type='number'
					placeholder='Введите сумму'
					error={errors.amount?.message}
					{...amountRegister}
					ref={el => {
						amountRegisterRef(el);
						amountRef.current = el;
					}}
				/>

				<Select
					label='Категория'
					error={errors.category?.message}
					defaultValue=''
					{...register('category', expenseFormValidation.category)}
				>
					<option value='' disabled>
						Выберите категорию
					</option>
					{CATEGORIES.map(c => (
						<option key={c.id} value={c.id}>
							{c.name}
						</option>
					))}
				</Select>

				<Input
					label='Дата'
					type='date'
					max={today}
					error={errors.date?.message}
					{...register('date', expenseFormValidation.date)}
				/>

				<Textarea
					label='Описание'
					rows={3}
					error={errors.description?.message}
					{...register('description', expenseFormValidation.description)}
				/>
			</div>

			<Button
				type='submit'
				disabled={expense ? !isDirty || !isValid : !isValid}
			>
				{expense ? 'Сохранить' : 'Добавить'}
			</Button>
		</form>
	);
};
