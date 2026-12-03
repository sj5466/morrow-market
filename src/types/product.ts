import type { ReactNode } from 'react';

export type CategoryId = 'total' | 'beauty' | 'living' | 'food' | 'fashion';

export type ProductTag = 'FOR YOU' | 'BEST' | 'NEW';

export type Mode = 'mobile' | 'desktop';

export interface Product {
	id: number;
	name: string;
	brand: string;
	category: CategoryId;
	// 클린 기준 배지 (저자극, 유기농 등)
	cleanTag: string;
	tag?: ProductTag;
	img: string;
	price: number;
	// 정가 (할인율 계산용)
	originalPrice: number;
	rating: number;
	reviewCount: number;
	likeCount: number;
}

export interface Category {
	id: CategoryId;
	name: string;
}

export interface CategoryFilterProps {
	list: Category[];
	selectedId: CategoryId;
	onSelect: (id: CategoryId) => void;
	getCount?: (id: CategoryId) => number;
}

export type SortKey = 'popular' | 'priceAsc' | 'priceDesc' | 'reviews';

export type PriceRangeId = 'under10k' | '10to30k' | 'over30k';

export interface PriceRange {
	id: PriceRangeId;
	label: string;
	min: number;
	max: number;
}

export interface FilterChipProps {
	label: string;
	pressed: boolean;
	onClick: () => void;
	icon?: ReactNode;
	mode?: Mode;
}

// 상품 상세

export interface ProductImage {
	src: string;
	alt: string;
}

export interface ProductOption {
	id: string;
	label: string;
	price: number;
	originalPrice: number;
}

export interface ProductReview {
	productId: number;
	breakdown: {
		label: string;
		percent: number;
	}[];
	keywords: string[];
}
export interface ProductDetailInfo {
	productId: number;
	// 예: 세럼 · 앰플
	subCategory: string;
	// 첫 번째가 대표 이미지
	images: ProductImage[];
	recommendFor: string[];
	description: string;
	// 용량, 구성, 색상
	optionTitle: string;
	// 첫 번째 옵션 가격은 products의 price와 같게 맞춤
	options: ProductOption[];
	cleanPoints: string[];
}

// 상세 페이지용 (products + productDetails)
export interface ProductDetail
	extends Product, Omit<ProductDetailInfo, 'productId'> {}
