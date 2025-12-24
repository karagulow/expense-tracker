import React from 'react';

import { cn } from '@/src/lib/utils';

interface Props {
	children: React.ReactNode;
	className?: string;
}

export const Container: React.FC<Props> = ({ className, children }) => {
	return (
		<div className={cn('w-full max-w-290 mx-auto px-5', className)}>
			{children}
		</div>
	);
};
