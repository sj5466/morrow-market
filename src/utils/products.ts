import { productDetails } from '@/data/productDetails';
import { products } from '@/data/products';
import type { Product, ProductDetail } from '@/types/product';

const productById = new Map(products.map((product) => [product.id, product]));

export const getProduct = (id: number) => productById.get(id);

/**
 * 목록 정보(products) + 상세 추가 정보(productDetails)를 합친다.
 * - 상품 자체가 없으면 undefined → 페이지에서 404 처리
 * - 상세 추가 정보가 없는 상품은 기본값(썸네일 1장, 빈 옵션 등)으로 채워서 항상 같은 모양을 돌려준다
 */
export const getProductDetail = (productId: number): ProductDetail | undefined => {
	const product = getProduct(productId);
	if (!product) return undefined;

	const info = productDetails.find((detail) => detail.productId === productId);

	return {
		...product,
		subCategory: '',
		images: [{ src: product.img, alt: product.name }],
		recommendFor: [],
		description: '',
		optionTitle: '',
		options: [],
		cleanPoints: [],
		...info, // 상세 정보가 있으면 위 기본값을 덮어씀
	};
};

/** id 목록 순서대로 상품을 찾는다. 없는 id는 건너뛴다 */
export const pickProducts = (ids: number[]) =>
	ids
		.map(getProduct)
		.filter((product): product is Product => product !== undefined);
