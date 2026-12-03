// 18600 => 18,600원
export const formatPrice = (value: number) =>
	`${value.toLocaleString('ko-KR')}원`;

export const formatNumber = (value: number) =>
	`${value.toLocaleString('ko-KR')}`;

// 할인율(%), 할인 없으면 0
export const getDiscountRate = ({
	price,
	originalPrice,
}: {
	price: number;
	originalPrice: number;
}) => {
	if (originalPrice <= price) return 0;
	return Math.round((1 - price / originalPrice) * 100);
};
