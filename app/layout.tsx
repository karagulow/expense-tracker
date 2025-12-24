import type { Metadata } from 'next';
import { Manrope } from 'next/font/google';
import './globals.css';
import { cn } from '@/src/lib/utils';
import { CreateExpense, Header } from '@/src/components/shared';
import { Container } from '@/src/components/ui';

const manropeSans = Manrope({
	variable: '--font-manrope-sans',
	subsets: ['latin', 'cyrillic'],
});

export const metadata: Metadata = {
	title: 'Expense Tracker',
	description:
		'Пет-проект "Трекер расходов" (Expense Tracker) — инструмент для учёта личных трат.',
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang='ru'>
			<body className={cn(manropeSans.variable, 'antialiased')}>
				<div className='flex flex-col gap-5'>
					<Header />
					<Container className='px-0'>{children}</Container>
					<CreateExpense />
				</div>
			</body>
		</html>
	);
}
