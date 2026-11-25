import type { Banner, Category } from '@/types/home';

export const categories: Category[] = [
	{
		id: 'beauty',
		title: '뷰티',
		subtitle: '저자극',
		description: '저자극 · 클린뷰티 성분 기준',
		img: '/images/serum.svg',
	},
	{
		id: 'living',
		title: '생활',
		subtitle: '친환경',
		description: '친환경 · 무향 · 리필 가능',
		img: '/images/diffuser.svg',
	},
	{
		id: 'food',
		title: '식품',
		subtitle: '유기농',
		description: '유기농 · 저당 · 비건 옵션',
		img: '/images/granola.svg',
	},
	{
		id: 'fashion',
		title: '패션',
		subtitle: '천연 소재',
		description: '오가닉 코튼 · 린넨 · 비건 레더',
		img: '/images/tote.svg',
	},
];

export const banners: Banner[] = [
	{
		id: 1,
		label: 'WINTER PURE EDIT',
		title: '겨울 보습 기획전',
		subtitle: '최대 40% 할인',
		startDate: '12.01',
		endDate: '12.14',
		description: '저자극 보습 라인과 무향 생활용품',
		img: '/images/cream.svg',
		link: '/products?collection=winter',
		buttonText: '기획전 보러가기',
	},
];

// 홈 화면 구성은 상품 정보를 복사하지 않고 id만 가리킨다
export const homeRecommendIds = [1, 2, 4, 5];
export const homePopularIds = [5, 2, 4];
