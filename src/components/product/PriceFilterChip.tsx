import type { FilterChipProps } from '@/types/product';

function PriceFilterChip({ filter }: { filter: FilterChipProps }) {
	return (
		<div>
			<button
				type="button"
				aria-pressed={filter.pressed}
				className={`${filter.icon ? 'flex items-center gap-1.5' : ''} h-9 rounded-full border border-line ${filter.mode === 'mobile' ? 'bg-surface px-3.5' : 'px-3'} bg-surface px-3.5 text-[13px]`}
			>
				{filter.icon && (
					<svg
						className="size-3.5"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="2"
						strokeLinecap="round"
						strokeLinejoin="round"
						aria-hidden="true"
					>
						<path d="M6 18c0-8 5-12 13-12 0 8-4 13-12 13" />
						<path d="M6 18l7-7" />
					</svg>
				)}
				{filter.label}
			</button>
		</div>
	);
}

export default PriceFilterChip;
