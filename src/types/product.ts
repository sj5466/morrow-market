import type { ReactNode } from 'react';

export type CategoryId = 'total' | 'beauty' | 'living' | 'food' | 'fashion';

export type ProductTag = 'FOR YOU' | 'BEST' | 'NEW';

export type Mode = 'mobile' | 'desktop';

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

export interface Category {
	id: string;
	name: string;
	selected: boolean;
}

export interface CategoryFilterProps {
	list: Category[];
	selectedId: string;
	onSelect: (id: string) => void;
	onCountLength?: (id: string) => number;
}

export interface FilterChipProps {
	label: string;
	pressed: boolean; // 선택 여부 → aria-pressed + 선택 스타일
	onClick: () => void;
	icon?: ReactNode;
	mode?: Mode;
}

/* ───────── 상품 상세 (상세 API에서만 내려오는 추가 정보) ───────── */

export interface ProductImage {
	src: string;
	/** 이미지마다 다른 대체 텍스트 (스크린리더용) */
	alt: string;
}

export interface ProductOption {
	id: string;
	/** 예: 30ml, 2개입, 아이보리 */
	label: string;
	price: number;
	originalPrice: number;
}

export interface ProductDetailInfo {
	/** 어떤 상품의 상세 정보인지 (Product.id) */
	productId: number;
	/** 브레드크럼용 세부 분류 (예: 세럼 · 앰플) */
	subCategory: string;
	/** 갤러리 이미지. 첫 번째가 대표 이미지 */
	images: ProductImage[];
	/** "이런 피부에 추천해요" 칩 */
	recommendFor: string[];
	/** 추천 영역 아래 한두 줄 설명 */
	description: string;
	/** 옵션 묶음 제목 (용량, 구성, 색상 등) */
	optionTitle: string;
	/** 첫 번째 옵션의 가격 = 목록의 price / originalPrice */
	options: ProductOption[];
	/** CLEAN POINT: 모로우 클린 기준을 통과한 이유 */
	cleanPoints: string[];
}

/** 상세 페이지에서 쓰는 최종 형태 = 목록 정보 + 상세 추가 정보 */
export interface ProductDetail extends Product, Omit<ProductDetailInfo, 'productId'> {}
