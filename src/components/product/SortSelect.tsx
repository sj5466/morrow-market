import type { Mode, SortKey } from '@/types/product';

type SortSelectProps = {
	sortList: Record<SortKey, string>;
	mode: Mode;
	selectedSortId: SortKey;
	onChangeSortId: (value: SortKey) => void;
};

function SortSelect({ sortList, mode, selectedSortId, onChangeSortId }: SortSelectProps) {
	return (
		<select
			className={
				mode === 'mobile'
					? 'h-9 bg-transparent text-[13px] text-ink'
					: 'h-10 rounded-full border border-line bg-surface px-3.5 text-sm text-ink md:px-4'
			}
			value={selectedSortId}
			onChange={(e) => onChangeSortId(e.target.value as SortKey)}
		>
			{(Object.keys(sortList) as SortKey[]).map((key) => (
				<option key={key} value={key}>
					{sortList[key]}
				</option>
			))}
		</select>
	);
}

export default SortSelect;
