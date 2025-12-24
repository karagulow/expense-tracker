'use client';

import { cn } from '@/src/lib/utils';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

interface Props {
	className?: string;
	title: string;
	children?: React.ReactNode;
	isOpen: boolean;
	onClose: () => void;
}

export const Modal: React.FC<Props> = ({
	className,
	title,
	children,
	isOpen,
	onClose,
}) => {
	const [mounted, setMounted] = useState(false);
	const [animate, setAnimate] = useState(false);
	const keydownListenerRef = useRef<(() => void) | null>(null);

	useEffect(() => {
		setMounted(true);
	}, []);

	const close = useCallback(() => {
		setAnimate(false);
		setTimeout(onClose, 300);
	}, [onClose]);

	useEffect(() => {
		if (!mounted) return;

		if (isOpen) {
			requestAnimationFrame(() => {
				setAnimate(true);
			});
			document.body.style.overflow = 'hidden';

			const handleKeyDown = (e: KeyboardEvent) => {
				if (e.key === 'Escape') {
					close();
				}
			};

			document.addEventListener('keydown', handleKeyDown);
			keydownListenerRef.current = () =>
				document.removeEventListener('keydown', handleKeyDown);

			return () => {
				if (keydownListenerRef.current) {
					keydownListenerRef.current();
					keydownListenerRef.current = null;
				}
				document.body.style.overflow = '';
			};
		}
	}, [mounted, isOpen, close]);

	if (!mounted) return null;

	return createPortal(
		<>
			{isOpen && (
				<>
					<div
						className={cn(
							'fixed inset-0 bg-black/50 backdrop-blur-[2px] z-10 transition-opacity duration-300',
							animate ? 'opacity-100' : 'opacity-0'
						)}
						onClick={close}
					></div>

					<div
						className={cn(
							'fixed right-0 sm:right-5 top-0 sm:top-5 flex flex-col gap-5 p-5 w-full sm:w-90 h-full sm:h-[calc(100vh-40px)] bg-white border-none sm:border border-[#EFF3F6] rounded-none sm:rounded-2xl transform transition-transform duration-300 z-10',
							animate ? 'translate-x-0' : 'translate-x-[calc(100%+20px)]',
							className
						)}
						onClick={e => e.stopPropagation()}
					>
						<div className='flex justify-between items-center'>
							<h2 className='text-lg font-bold'>{title}</h2>
							<button
								className='opacity-50 hover:opacity-100 cursor-pointer transition'
								type='button'
								onClick={close}
							>
								<img src='/x.svg' alt='Close' />
							</button>
						</div>
						<div className='h-full'>{children}</div>
					</div>
				</>
			)}
		</>,
		document.body
	);
};
