import type { CartItem } from '@/types/cart';

export const cartItems: CartItem[] = [
	{ id: 1, productId: 1, option: '30ml', quantity: 1, checked: true },
	{ id: 2, productId: 2, option: '50ml', quantity: 1, checked: true },
	{ id: 3, productId: 5, option: '기본', quantity: 2, checked: false },
];
