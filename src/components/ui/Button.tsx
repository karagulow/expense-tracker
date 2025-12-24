import React from 'react';

import { cn } from '@/src/lib/utils';

interface Props {
	className?: string;
	children?: React.ReactNode;
	type?: 'button' | 'submit';
	disabled?: boolean;
	onClick?: () => void;
}

export const Button: React.FC<Props> = ({
	className,
	children,
	type = 'button',
	disabled,
	onClick,
}) => {
	return (
		<button
			className={cn(
				'flex gap-2.5 justify-center items-center p-2.5 rounded-lg bg-[#005bff] hover:opacity-90 active:scale-99 w-full cursor-pointer text-white font-semibold transition',
				disabled && 'pointer-events-none opacity-50',
				className
			)}
			type={type}
			disabled={disabled}
			onClick={onClick}
		>
			{children}
		</button>
	);
};
