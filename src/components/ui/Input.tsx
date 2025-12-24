'use client';

import React from 'react';

import { cn } from '@/src/lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
	label?: string;
	error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
	({ label, error, className, ...props }, ref) => {
		return (
			<div className='flex flex-col gap-1'>
				{label && <label className='font-medium opacity-50'>{label}</label>}

				<input
					ref={ref}
					className={cn(
						'rounded-lg border px-3 py-2.5 outline-none transition',
						error
							? 'border-red-500 focus:ring-2 focus:ring-red-200'
							: 'border-[#eff3f6] focus:ring-2 focus:ring-[#eff3f688]',
						className
					)}
					{...props}
				/>

				{error && <span className='text-xs text-red-500'>{error}</span>}
			</div>
		);
	}
);

Input.displayName = 'Input';
