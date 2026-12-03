export interface CartItem {
	id: number;
	// 상품 정보는 products에서 찾음
	productId: number;
	option: string;
	quantity: number;
	checked: boolean;
}
