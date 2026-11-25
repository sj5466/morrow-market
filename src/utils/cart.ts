import type { CartItem } from '@/types/cart';
import type { Product } from '@/types/product';

export const FREE_SHIPPING_THRESHOLD = 30000;
export const SHIPPING_FEE = 3000;

export interface CartLine {
	item: CartItem;
	product: Product;
}

/** 선택한 상품 기준으로 결제 금액을 계산한다 */
export const calcCartSummary = (lines: CartLine[]) => {
	const selected = lines.filter((line) => line.item.checked);

	const listTotal = selected.reduce((sum, { item, product }) => sum + product.originalPrice * item.quantity, 0);
	const saleTotal = selected.reduce((sum, { item, product }) => sum + product.price * item.quantity, 0);
	const discount = listTotal - saleTotal;
	const shippingFee = selected.length === 0 || saleTotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;

	return {
		selectedCount: selected.length,
		listTotal,
		discount,
		shippingFee,
		/** 무료배송까지 남은 금액. 이미 채웠으면 0 */
		remainingForFreeShipping: Math.max(0, FREE_SHIPPING_THRESHOLD - saleTotal),
		payTotal: saleTotal + shippingFee,
	};
};
