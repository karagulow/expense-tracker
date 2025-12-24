'use client';

import React, { useMemo } from 'react';
import { Doughnut } from 'react-chartjs-2';
import {
	Chart as ChartJS,
	ArcElement,
	Tooltip,
	Legend,
	ChartOptions,
	TooltipItem,
} from 'chart.js';

import { formatCurrency, formatPercentage } from '@/src/lib/format';
import { useExpensesStore } from '@/src/store/useExpensesStore';
import { CATEGORIES } from '@/src/constants/categories';

ChartJS.register(ArcElement, Tooltip, Legend);

export const Summary: React.FC = () => {
	const expenses = useExpensesStore(state => state.expenses);

	const { totalAmount, chartData } = useMemo(() => {
		const grouped = CATEGORIES.map(cat => {
			const amount = expenses
				.filter(e => e.category === cat.id)
				.reduce((sum, e) => sum + e.amount, 0);
			return {
				id: cat.id,
				category: cat.name,
				amount,
				color: cat.color,
			};
		}).filter(item => item.amount > 0);

		const total = grouped.reduce((sum, item) => sum + item.amount, 0);

		const dataWithPercentages = grouped
			.map(item => ({
				...item,
				percentage: total > 0 ? (item.amount / total) * 100 : 0,
			}))
			.sort((a, b) => b.amount - a.amount);

		return { totalAmount: total, chartData: dataWithPercentages };
	}, [expenses]);

	const pieData = {
		labels: chartData.map(item => item.category),
		datasets: [
			{
				data: chartData.map(item => item.amount),
				backgroundColor: chartData.map(item => item.color),
				hoverBorderColor: '#ffffff',
			},
		],
	};

	const options: ChartOptions<'doughnut'> = {
		responsive: true,
		maintainAspectRatio: true,
		aspectRatio: 1,
		cutout: '70%',
		plugins: {
			legend: {
				display: false,
			},
			tooltip: {
				callbacks: {
					label: (context: TooltipItem<'doughnut'>) => {
						const label = context.label || '';
						const value = context.raw as number;
						return `${label}: ${formatCurrency(value)}`;
					},
				},
				backgroundColor: 'rgba(255, 255, 255, 0.95)',
				titleColor: '#001a34',
				bodyColor: '#001a34',
				borderColor: '#eff3f6',
				borderWidth: 1,
				padding: 12,
				boxPadding: 6,
				usePointStyle: true,
			},
		},
	};

	return (
		<div className='flex flex-col gap-4'>
			<div className='flex justify-between px-5 py-4 bg-white border border-[#EFF3F6] rounded-2xl'>
				<span>Всего потрачено:</span>
				<span className='font-bold text-[20px]'>
					{formatCurrency(totalAmount)}
				</span>
			</div>

			{chartData.length > 0 && (
				<div className='flex flex-col gap-5 p-5 bg-white border border-[#EFF3F6] rounded-2xl'>
					<div className='flex justify-center items-center'>
						<div className='w-full max-w-[320px] mx-auto'>
							<div className='relative' style={{ paddingBottom: '100%' }}>
								<div className='absolute inset-0'>
									<Doughnut data={pieData} options={options} />
								</div>
							</div>
						</div>
					</div>

					<ul className='flex flex-col gap-2'>
						{chartData.map((item, index) => (
							<React.Fragment key={item.id}>
								<li className='flex justify-between items-center'>
									<span className='text-gray-800'>{item.category}</span>

									<p className='text-right'>
										<span className='opacity-50 mr-1'>
											{formatPercentage(item.percentage)} /
										</span>
										<span className='font-medium text-gray-900'>
											{formatCurrency(item.amount)}
										</span>
									</p>
								</li>
								{index < chartData.length - 1 && (
									<hr className='border-b-0 border-[#eff3f6]' />
								)}
							</React.Fragment>
						))}
					</ul>
				</div>
			)}
		</div>
	);
};
