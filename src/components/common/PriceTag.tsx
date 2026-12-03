import { formatPrice } from '@/utils/price';

type PriceTagProps = {
	discountRate: number;
	price: number;
	originalPrice: number;
};

const PriceTag = ({ discountRate, price, originalPrice }: PriceTagProps) => {
	return (
		<div className="mt-1 flex items-baseline gap-2.5">
			{discountRate > 0 && (
				<strong className="text-[22px] text-sale md:text-[28px]">
					{discountRate}%
				</strong>
			)}
			<strong className="text-[22px] md:text-[28px]">
				{formatPrice(price)}
			</strong>
			{discountRate > 0 && (
				<span className="text-sm text-sub line-through md:text-[15px]">
					{formatPrice(originalPrice)}
				</span>
			)}
		</div>
	);
};

export default PriceTag;
