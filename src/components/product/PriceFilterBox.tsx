import { priceRanges } from '@/data/products';
import type { PriceRangeId } from '@/types/product';
import PriceFilterChip from './PriceFilterChip';

type PriceFilterBoxProps = {
	selected: PriceRangeId | null;
	onChange: (range: PriceRangeId | null) => void;
};

/**
 * PriceFilterBox 컴포넌트
 * 가격대 필터 박스를 렌더링합니다.
 */

function PriceFilterBox({ selected, onChange }: PriceFilterBoxProps) {
	return (
		<section className="flex flex-col gap-3 rounded-3xl border border-line bg-surface p-[18px]">
			<h2 className="text-[15px] font-bold">가격대</h2>
			<div className="flex flex-wrap gap-2">
				{priceRanges.map((range) => (
					<PriceFilterChip
						key={range.id}
						filter={{
							label: range.label,
							pressed: selected === range.id,
							// 선택된 칩 다시 누르면 해제
							onClick: () => onChange(selected === range.id ? null : range.id),
						}}
					/>
				))}
			</div>
		</section>
	);
}

export default PriceFilterBox;
