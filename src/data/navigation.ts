import type { NavLink } from '@/types/navigation';

/** 데스크톱 헤더 카테고리 메뉴 */
export const categoryMenus: NavLink[] = [
	{ id: 'beauty', label: '뷰티', to: '/products?category=beauty' },
	{ id: 'living', label: '생활', to: '/products?category=living' },
	{ id: 'food', label: '식품', to: '/products?category=food' },
	{ id: 'fashion', label: '패션', to: '/products?category=fashion' },
	{ id: 'event', label: '기획전', to: '/products?collection=winter', highlight: true },
];

/** 데스크톱 헤더 오른쪽 사용자 메뉴 */
export const userMenus: NavLink[] = [
	{ id: 'wishlist', label: '찜 목록', to: '/wishlist', icon: 'heart' },
	{ id: 'cart', label: '장바구니', to: '/cart', icon: 'bag', showCartCount: true },
	{ id: 'mypage', label: '마이페이지', to: '/mypage', icon: 'user' },
];

/** 모바일 헤더 오른쪽 메뉴 */
export const mobileUserMenus: NavLink[] = [
	{ id: 'search', label: '검색', to: '/products', icon: 'search' },
	{ id: 'cart', label: '장바구니', to: '/cart', icon: 'bag', showCartCount: true },
];

/** 모바일 하단 탭바 */
export const bottomTabs: NavLink[] = [
	{ id: 'home', label: '홈', to: '/', icon: 'home' },
	{ id: 'category', label: '카테고리', to: '/products', icon: 'grid' },
	{ id: 'recommend', label: '맞춤 추천', to: '/recommend', icon: 'leaf', featured: true },
	{ id: 'wishlist', label: '찜', to: '/wishlist', icon: 'heart' },
	{ id: 'mypage', label: '마이페이지', to: '/mypage', icon: 'user' },
];
