export type IconName =
	| 'home'
	| 'grid'
	| 'leaf'
	| 'heart'
	| 'user'
	| 'search'
	| 'bag'
	| 'next'
	| 'check'
	| 'plus'
	| 'minus'
	| 'close'
	| 'prev'
	| 'cart'
	| 'star';

export interface NavLink {
	id: string;
	label: string;
	to: string;
	icon?: IconName;
	// 기획전 강조
	highlight?: boolean;
	// 하단탭 가운데 큰 버튼
	featured?: boolean;
	// 장바구니 개수 배지
	showCartCount?: boolean;
}
