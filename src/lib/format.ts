export const formatCurrency = (amount: number): string => {
	return (
		new Intl.NumberFormat('ru-RU', {
			minimumFractionDigits: 0,
			maximumFractionDigits: 0,
		}).format(amount) + ' ₽'
	);
};

export const formatPercentage = (value: number): string => {
	return `${value.toFixed(1)}%`;
};
