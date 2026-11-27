import { priceFilterList } from '@/data/products';
import PriceFilterChip from './PriceFilterChip';

function PriceFilterBox() {
	return (
		<section className="flex flex-col gap-3 rounded-3xl border border-line bg-surface p-[18px]">
			<h2 className="text-[15px] font-bold">가격대</h2>
			<div className="flex flex-wrap gap-2">
				{Object.entries(priceFilterList).map(([key, value]) => (
					<PriceFilterChip
						key={key}
						filter={{
							label: value,
							pressed: false,
							mode: 'desktop',
							onClick: () => {},
						}}
					/>
				))}
			</div>
		</section>
	);
}

export default PriceFilterBox;
