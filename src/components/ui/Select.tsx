'use client';

import React from 'react';
import { cn } from '@/src/lib/utils';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
	label?: string;
	error?: string;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
	({ label, error, className, children, ...props }, ref) => {
		return (
			<div className='flex flex-col gap-1'>
				{label && <label className='font-medium opacity-50'>{label}</label>}

				<select
					ref={ref}
					className={cn(
						'rounded-lg border px-3 py-2.5 outline-none transition bg-white',
						error
							? 'border-red-500 focus:ring-2 focus:ring-red-200'
							: 'border-[#eff3f6] focus:ring-2 focus:ring-[#eff3f688]',
						className
					)}
					{...props}
				>
					{children}
				</select>

				{error && <span className='text-xs text-red-500'>{error}</span>}
			</div>
		);
	}
);

Select.displayName = 'Select';
