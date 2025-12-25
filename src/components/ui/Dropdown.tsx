'use client';

import { useEffect, useRef, useState } from 'react';

interface Option {
	label: string;
	value: string;
}

interface Props {
	options: Option[];
	value: string[];
	onChange: (values: string[]) => void;
	placeholder?: string;
}

export const Dropdown: React.FC<Props> = ({
	options,
	value,
	onChange,
	placeholder = 'Выберите значения',
}) => {
	const [open, setOpen] = useState(false);
	const ref = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const handler = (e: MouseEvent) => {
			if (ref.current && !ref.current.contains(e.target as Node)) {
				setOpen(false);
			}
		};
		document.addEventListener('mousedown', handler);
		return () => document.removeEventListener('mousedown', handler);
	}, []);

	const toggleValue = (val: string) => {
		if (value.includes(val)) {
			onChange(value.filter(v => v !== val));
		} else {
			onChange([...value, val]);
		}
	};

	const selectedOptions = options.filter(o => value.includes(o.value));

	return (
		<div ref={ref} className='relative w-full'>
			<button
				type='button'
				onClick={() => setOpen(v => !v)}
				className='
          h-11 w-full rounded-xl border border-[#EFF3F6] bg-white px-3 text-left focus:outline-none focus:ring-2 focus:ring-[#eff3f688] cursor-pointer transition'
			>
				{selectedOptions.length === 0 ? (
					<span className='opacity-50'>{placeholder}</span>
				) : (
					<div className='flex gap-1 overflow-hidden'>
						{selectedOptions.map(opt => (
							<span
								key={opt.value}
								className='
                  rounded-md bg-blue-100 px-2 py-0.5 text-[14px] text-[#005BFF]
                '
							>
								{opt.label}
							</span>
						))}
					</div>
				)}
			</button>

			{open && (
				<ul
					className='
            absolute z-10 mt-2 max-h-60 w-full overflow-auto
            rounded-lg border border-[#EFF3F6] bg-white shadow-lg
          '
				>
					{options.map(option => {
						const checked = value.includes(option.value);

						return (
							<li
								key={option.value}
								onClick={() => toggleValue(option.value)}
								className='
                  flex cursor-pointer items-center gap-3 px-4 py-2
                  hover:bg-blue-50
                '
							>
								<input
									type='checkbox'
									checked={checked}
									readOnly
									className='accent-[#005BFF]'
								/>
								<span>{option.label}</span>
							</li>
						);
					})}
				</ul>
			)}
		</div>
	);
};
