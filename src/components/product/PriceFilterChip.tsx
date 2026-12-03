import type { FilterChipProps } from '@/types/product';

function PriceFilterChip({ filter }: { filter: FilterChipProps }) {
	const { label, pressed, onClick, icon } = filter;

	return (
		<button
			type="button"
			aria-pressed={pressed}
			onClick={onClick}
			className={`flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-[13px] ${
				pressed ? 'border-primary bg-mint-100 font-bold text-primary' : 'border-line bg-surface'
			}`}
		>
			{icon}
			{label}
		</button>
	);
}

export default PriceFilterChip;
