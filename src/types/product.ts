export type CategoryId = 'beauty' | 'living' | 'food' | 'fashion';

export type ProductTag = 'FOR YOU' | 'BEST' | 'NEW';

export interface Product {
	id: number;
	name: string;
	brand: string;
	category: CategoryId;
	/** 모로우 클린 기준 배지 (예: 저자극, 유기농) */
	cleanTag: string;
	tag?: ProductTag;
	img: string;
	/** 판매가 */
	price: number;
	/** 정가. 할인율은 price와 originalPrice로 계산한다 */
	originalPrice: number;
	rating: number;
	reviewCount: number;
	likeCount: number;
}
