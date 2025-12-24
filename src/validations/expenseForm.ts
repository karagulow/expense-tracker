import { ExpenseFormValues } from '@/src/types/expense';

export const expenseFormValidation = {
	amount: {
		required: 'Введите сумму',
		valueAsNumber: true,
		validate: (value: number) => value > 0 || 'Сумма должна быть больше 0',
	},
	category: {
		required: 'Выберите категорию',
	},
	date: {
		required: 'Выберите дату',
		validate: (value: string) => {
			const today = new Date().toISOString().split('T')[0];
			return value <= today || 'Дата не может быть в будущем';
		},
	},
	description: {
		required: 'Введите описание',
		minLength: {
			value: 3,
			message: 'Минимум 3 символа',
		},
	},
} satisfies Record<keyof ExpenseFormValues, object>;
