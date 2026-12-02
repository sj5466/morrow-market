import type { Mode } from '@/types/product';

type SortSelectProps = {
	sortList: Record<string, string>;
	mode: Mode;
	selectedSortId: string;
	onChangeSortId: (value: string) => void;
};

function SortSelect({
	sortList,
	mode,
	selectedSortId,
	onChangeSortId,
}: SortSelectProps) {
	return (
		<>
			<select
				className={
					mode === 'mobile'
						? 'h-9 bg-transparent text-[13px] text-ink'
						: 'h-10 rounded-full border border-line bg-surface px-3.5 text-sm text-ink md:px-4'
				}
				value={selectedSortId}
				onChange={(e) => onChangeSortId(e.target.value)}
			>
				{Object.entries(sortList).map(([key, value]) => (
					<option key={key} value={key}>
						{value}
					</option>
				))}
			</select>
		</>
	);
}

export default SortSelect;
