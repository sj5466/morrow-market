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
	| 'cart';

export interface NavLink {
	id: string;
	label: string;
	to: string;
	icon?: IconName;
	/** 기획전처럼 강조해서 보여 줄 메뉴 */
	highlight?: boolean;
	/** 하단 탭바 가운데의 큰 원형 버튼 */
	featured?: boolean;
	/** 장바구니 개수 배지를 붙일 메뉴 */
	showCartCount?: boolean;
}
