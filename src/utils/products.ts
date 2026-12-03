import { productDetails } from '@/data/productDetails';
import { products } from '@/data/products';
import type { Product, ProductDetail } from '@/types/product';

const productById = new Map(products.map((product) => [product.id, product]));

export const getProduct = (id: number) => productById.get(id);

// products + productDetails 합침
// 상세 정보 없는 상품은 기본값으로 채움
export const getProductDetail = (
	productId: number,
): ProductDetail | undefined => {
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
		...info,
	};
};

// id 순서대로 상품 찾기 (없는 id는 제외)
export const pickProducts = (ids: number[]) =>
	ids
		.map(getProduct)
		.filter((product): product is Product => product !== undefined);
