import { products } from '@/data/products';
import type { Product } from '@/types/product';

const productById = new Map(products.map((product) => [product.id, product]));

export const findProduct = (id: number) => productById.get(id);

/** id 목록 순서대로 상품을 찾는다. 없는 id는 건너뛴다 */
export const pickProducts = (ids: number[]) =>
	ids
		.map(findProduct)
		.filter((product): product is Product => product !== undefined);
