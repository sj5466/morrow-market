export interface CartItem {
	id: number;
	/** 상품 정보는 products에만 두고, 장바구니는 id로 가리킨다 */
	productId: number;
	option: string;
	quantity: number;
	checked: boolean;
}
