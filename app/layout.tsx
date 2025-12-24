import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { cn } from '@/src/lib/utils';
import { Header } from '@/src/components/shared';

const interSans = Inter({
	variable: '--font-inter-sans',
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
			<body className={cn(interSans.variable, 'antialiased')}>
				<div>
					<Header />
					<div>{children}</div>
				</div>
			</body>
		</html>
	);
}
