'use client';

import React from 'react';

import { Dropdown } from '@/src/components/ui';
import { CATEGORIES } from '@/src/constants/categories';
import { useExpensesStore } from '@/src/store/useExpensesStore';

export const CategoryFilter: React.FC = () => {
	const categoryFilter = useExpensesStore(state => state.categoryFilter);
	const setCategoryFilter = useExpensesStore(state => state.setCategoryFilter);

	return (
		<Dropdown
			value={categoryFilter}
			onChange={setCategoryFilter}
			placeholder='Выберите категории'
			options={CATEGORIES.map(cat => ({ label: cat.name, value: cat.id }))}
		/>
	);
};
