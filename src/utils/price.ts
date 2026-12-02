/** 18600 → "18,600원" */
export const formatPrice = (value: number) =>
	`${value.toLocaleString('ko-KR')}원`;

export const formatNumber = (value: number) =>
	`${value.toLocaleString('ko-KR')}`;

/** 정가와 판매가로 할인율(%)을 계산한다. 할인이 없으면 0 */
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
