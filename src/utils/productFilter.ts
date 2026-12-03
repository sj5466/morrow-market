import { priceRanges } from '@/data/products';
import type { CategoryId, PriceRangeId, Product, SortKey } from '@/types/product';

// 상품 목록 필터/정렬/페이징 => 4주차 MSW 핸들러로 옮길 예정

export type ProductFilters = {
	category: CategoryId;
	skinOnly: boolean;
	onlySale: boolean;
	priceRange: PriceRangeId | null;
};

export const isOnSale = (product: Product) => product.price < product.originalPrice;

// 피부 프로필 만들기 전까지 FOR YOU 태그로 임시 처리
export const isSkinMatch = (product: Product) => product.tag === 'FOR YOU';

export function filterProducts(list: Product[], filters: ProductFilters) {
	const range = priceRanges.find((r) => r.id === filters.priceRange);

	return list.filter(
		(product) =>
			(filters.category === 'total' || product.category === filters.category) &&
			(!filters.skinOnly || isSkinMatch(product)) &&
			(!filters.onlySale || isOnSale(product)) &&
			(!range || (product.price >= range.min && product.price <= range.max)),
	);
}

export function sortProducts(list: Product[], sort: SortKey) {
	switch (sort) {
		case 'popular':
			return list.toSorted((a, b) => b.likeCount - a.likeCount);
		case 'priceAsc':
			return list.toSorted((a, b) => a.price - b.price);
		case 'priceDesc':
			return list.toSorted((a, b) => b.price - a.price);
		case 'reviews':
			return list.toSorted((a, b) => b.reviewCount - a.reviewCount);
	}
}

// page는 0부터
export function paginate<T>(list: T[], page: number, size: number) {
	return list.slice(page * size, (page + 1) * size);
}

export function countByCategory(list: Product[], category: CategoryId) {
	return category === 'total' ? list.length : list.filter((p) => p.category === category).length;
}
