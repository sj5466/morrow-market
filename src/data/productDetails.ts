import type { ProductDetailInfo } from '@/types/product';

const INGREDIENTS_IMAGE = '/images/ingredients.svg';

/**
 * 상품 상세 API(GET /products/:id) 응답이라고 가정한 추가 정보.
 * 목록 정보(이름, 가격 등)는 products.ts에 있고, 여기에는 상세 화면에만 필요한 값만 둔다.
 * 모든 상품에 있는 건 아니다 → 없는 상품은 상세 화면에서 대체 처리가 필요하다.
 */
export const productDetails: ProductDetailInfo[] = [
	{
		productId: 1,
		subCategory: '세럼 · 앰플',
		images: [
			{ src: '/images/serum.svg', alt: '시카 카밍 세럼 30ml 정면' },
			{ src: '/images/cream.svg', alt: '같은 시카 라인의 진정 크림' },
			{ src: '/images/tube.svg', alt: '같은 시카 라인의 선크림' },
			{ src: INGREDIENTS_IMAGE, alt: '시카 카밍 세럼 전성분표' },
		],
		recommendFor: ['수부지', '민감 · 진정', '무향', '저자극 테스트 완료'],
		description:
			'병풀 추출물이 붉어진 피부를 진정시키고, 가벼운 제형이라 수부지 피부에도 답답하지 않아요.',
		optionTitle: '용량',
		options: [
			{ id: '30ml', label: '30ml', price: 18600, originalPrice: 24800 },
			{ id: '50ml', label: '50ml', price: 26100, originalPrice: 34800 },
		],
		cleanPoints: [
			'병풀 추출물 중심의 단순한 성분 구성',
			'인공 향료 · 색소를 넣지 않은 무향 포뮬러',
			'민감 피부 대상 저자극 테스트 완료',
		],
	},
	{
		productId: 2,
		subCategory: '크림',
		images: [
			{ src: '/images/cream.svg', alt: '세라마이드 수분 크림 정면' },
			{ src: '/images/serum.svg', alt: '함께 쓰기 좋은 세라마이드 앰플' },
			{ src: INGREDIENTS_IMAGE, alt: '세라마이드 수분 크림 전성분표' },
		],
		recommendFor: ['건성', '장벽 강화', '속당김'],
		description:
			'세라마이드와 판테놀이 무너진 피부 장벽을 채워 주고, 바른 뒤에도 끈적임 없이 촉촉함이 오래가요.',
		optionTitle: '용량',
		options: [
			{ id: '50ml', label: '50ml', price: 21700, originalPrice: 31000 },
			{
				id: '100ml',
				label: '100ml 대용량',
				price: 34700,
				originalPrice: 49600,
			},
		],
		cleanPoints: [
			'피부 지질과 비슷한 세라마이드 3종 배합',
			'파라벤 · 미네랄 오일 무첨가',
			'재활용이 쉬운 단일 소재 용기',
		],
	},
	{
		productId: 3,
		subCategory: '선케어',
		images: [
			{ src: '/images/tube.svg', alt: '저자극 무기자차 선크림 정면' },
			{ src: '/images/serum.svg', alt: '선크림 전에 바르는 진정 세럼' },
			{ src: INGREDIENTS_IMAGE, alt: '무기자차 선크림 전성분표' },
		],
		recommendFor: ['민감성', '눈시림 걱정', '데일리 선케어'],
		description:
			'무기자차 성분만 사용해 눈시림이 적고, 백탁 없이 얇게 펴 발려 메이크업 전에도 부담 없어요.',
		optionTitle: '용량',
		options: [
			{ id: '50ml', label: '50ml', price: 16100, originalPrice: 18900 },
			{ id: '50ml-2', label: '50ml × 2개', price: 29800, originalPrice: 37800 },
		],
		cleanPoints: [
			'징크옥사이드 · 티타늄디옥사이드만 사용한 무기자차',
			'산호초에 유해한 옥시벤존 · 옥티녹세이트 미사용',
			'안자극 테스트 완료',
		],
	},
	{
		productId: 4,
		subCategory: '디퓨저 · 캔들',
		images: [
			{ src: '/images/diffuser.svg', alt: '편백 리필 디퓨저 정면' },
			{ src: '/images/diffuser.svg', alt: '리필 파우치로 다시 채우는 모습' },
			{ src: INGREDIENTS_IMAGE, alt: '편백 디퓨저 원료 표기' },
		],
		recommendFor: ['욕실', '드레스룸', '은은한 우디 향'],
		description:
			'국산 편백 오일로 숲속 같은 향을 내고, 다 쓴 병은 리필 파우치로 채워 계속 쓸 수 있어요.',
		optionTitle: '구성',
		options: [
			{ id: 'set', label: '본품 200ml', price: 24000, originalPrice: 26700 },
			{ id: 'refill', label: '리필 200ml', price: 16800, originalPrice: 18700 },
		],
		cleanPoints: [
			'국산 편백 에센셜 오일 사용',
			'프탈레이트 무첨가 향료',
			'리필 파우치로 플라스틱 사용량 70% 절감',
		],
	},
	{
		productId: 5,
		subCategory: '시리얼 · 그래놀라',
		images: [
			{ src: '/images/granola.svg', alt: '오트 그래놀라 500g 패키지' },
			{ src: '/images/granola.svg', alt: '요거트에 곁들인 그래놀라' },
			{ src: INGREDIENTS_IMAGE, alt: '오트 그래놀라 원재료 및 영양정보' },
		],
		recommendFor: ['아침 대용', '유기농', '바삭한 식감'],
		description:
			'유기농 귀리를 낮은 온도에서 천천히 구워 바삭하고, 설탕 대신 메이플 시럽으로 은은하게 달아요.',
		optionTitle: '구성',
		options: [
			{ id: '1ea', label: '500g × 1개', price: 8900, originalPrice: 8900 },
			{ id: '2ea', label: '500g × 2개', price: 16900, originalPrice: 17800 },
		],
		cleanPoints: [
			'유기농 인증 귀리 사용',
			'정제 설탕 · 합성 첨가물 무첨가',
			'종이 소재 재활용 패키지',
		],
	},
	{
		productId: 6,
		subCategory: '가방',
		images: [
			{ src: '/images/tote.svg', alt: '오가닉 코튼 토트백 정면' },
			{ src: '/images/tote.svg', alt: '토트백 착용 컷' },
			{ src: INGREDIENTS_IMAGE, alt: '토트백 소재 및 세탁 정보' },
		],
		recommendFor: ['데일리 장바구니', '노트북 수납', '가벼운 무게'],
		description:
			'두꺼운 오가닉 코튼 캔버스로 만들어 13인치 노트북도 들어가고, 오래 써도 형태가 잘 유지돼요.',
		optionTitle: '색상',
		options: [
			{ id: 'ivory', label: '아이보리', price: 29000, originalPrice: 29000 },
			{
				id: 'forest',
				label: '포레스트 그린',
				price: 29000,
				originalPrice: 29000,
			},
		],
		cleanPoints: [
			'GOTS 인증 오가닉 코튼 100%',
			'저영향 염료로 염색',
			'공정무역 공방에서 제작',
		],
	},
	{
		productId: 7,
		subCategory: '세럼 · 앰플',
		images: [
			{ src: '/images/serum.svg', alt: '병풀 수분 앰플 50ml 정면' },
			{ src: '/images/cream.svg', alt: '앰플 다음에 바르는 수분 크림' },
			{ src: INGREDIENTS_IMAGE, alt: '병풀 수분 앰플 전성분표' },
		],
		recommendFor: ['수부지', '속건조', '진정'],
		description:
			'병풀과 히알루론산이 속건조를 채워 주고, 흡수가 빨라 아침 루틴에도 잘 맞아요.',
		optionTitle: '용량',
		options: [
			{ id: '50ml', label: '50ml', price: 22400, originalPrice: 28000 },
			{ id: '100ml', label: '100ml', price: 36800, originalPrice: 46000 },
		],
		cleanPoints: [
			'병풀 추출물 70% 함유',
			'에탄올 · 인공 향료 무첨가',
			'비건 인증 포뮬러',
		],
	},
	{
		productId: 8,
		subCategory: '간식',
		images: [
			{ src: '/images/granola.svg', alt: '저당 그래놀라 바 10입 패키지' },
			{ src: '/images/granola.svg', alt: '그래놀라 바 단면' },
			{ src: INGREDIENTS_IMAGE, alt: '그래놀라 바 원재료 및 영양정보' },
		],
		recommendFor: ['저당 간식', '운동 전후', '휴대 간편'],
		description:
			'당류를 1개당 3g으로 줄이고 견과류로 고소함을 살려, 오후 간식으로 부담 없어요.',
		optionTitle: '구성',
		options: [
			{ id: '10', label: '10입', price: 13200, originalPrice: 15000 },
			{ id: '30', label: '30입', price: 36900, originalPrice: 45000 },
		],
		cleanPoints: [
			'1개당 당류 3g',
			'인공 감미료 무첨가',
			'국산 현미 · 견과류 사용',
		],
	},
	{
		productId: 9,
		subCategory: '클렌징',
		images: [
			{ src: '/images/tube.svg', alt: '약산성 젤 클렌저 200ml 정면' },
			{ src: '/images/tube.svg', alt: '젤 제형 거품 컷' },
			{ src: INGREDIENTS_IMAGE, alt: '약산성 젤 클렌저 전성분표' },
		],
		recommendFor: ['약산성', '세안 후 당김', '모든 피부'],
		description:
			'pH 5.5 약산성으로 세안 후에도 당기지 않고, 부드러운 거품이 노폐물만 씻어내요.',
		optionTitle: '용량',
		options: [
			{ id: '200ml', label: '200ml', price: 12800, originalPrice: 16000 },
			{
				id: '200ml-refill',
				label: '200ml + 리필 200ml',
				price: 21900,
				originalPrice: 28000,
			},
		],
		cleanPoints: [
			'pH 5.5 약산성',
			'설페이트 계면활성제 미사용',
			'리필 파우치 제공',
		],
	},
	{
		productId: 18,
		subCategory: '세럼 · 앰플',
		images: [
			{ src: '/images/serum.svg', alt: '비타민 C 브라이트닝 세럼 정면' },
			{ src: '/images/tube.svg', alt: '함께 쓰기 좋은 톤업 선크림' },
			{ src: INGREDIENTS_IMAGE, alt: '비타민 C 세럼 전성분표' },
		],
		recommendFor: ['칙칙한 피부톤', '잡티 케어', '비타민 입문'],
		description:
			'안정화한 비타민 C 유도체를 사용해 자극은 줄이고, 꾸준히 쓰면 피부톤이 맑아져요.',
		optionTitle: '용량',
		options: [
			{ id: '30ml', label: '30ml', price: 21600, originalPrice: 36000 },
			{ id: '30ml-2', label: '30ml × 2개', price: 39800, originalPrice: 72000 },
		],
		cleanPoints: [
			'저자극 비타민 C 유도체 사용',
			'빛 차단 갈색 유리병',
			'인공 색소 무첨가',
		],
	},
	{
		productId: 24,
		subCategory: '욕실용품',
		images: [
			{ src: '/images/diffuser.svg', alt: '대나무 칫솔 4입 패키지' },
			{ src: INGREDIENTS_IMAGE, alt: '대나무 칫솔 소재 정보' },
		],
		recommendFor: ['플라스틱 줄이기', '가족용', '부드러운 모'],
		description:
			'손잡이는 자연 분해되는 대나무, 칫솔모는 식물성 원료로 만들어 플라스틱 사용을 줄여요.',
		optionTitle: '구성',
		options: [
			{ id: '4', label: '4입', price: 8900, originalPrice: 8900 },
			{ id: '12', label: '12입', price: 24900, originalPrice: 26700 },
		],
		cleanPoints: [
			'FSC 인증 대나무 손잡이',
			'식물성 원료 칫솔모',
			'종이 포장재 사용',
		],
	},
	{
		productId: 36,
		subCategory: '음료',
		images: [
			{ src: '/images/granola.svg', alt: '무가당 아몬드 밀크 1L 패키지' },
			{ src: INGREDIENTS_IMAGE, alt: '아몬드 밀크 원재료 및 영양정보' },
		],
		recommendFor: ['유당불내증', '비건', '무가당'],
		description:
			'당을 넣지 않아 고소한 맛 그대로이고, 커피나 시리얼에 우유 대신 쓰기 좋아요.',
		optionTitle: '구성',
		options: [
			{ id: '6', label: '1L × 6개', price: 18400, originalPrice: 21600 },
			{ id: '12', label: '1L × 12개', price: 34900, originalPrice: 43200 },
		],
		cleanPoints: [
			'당류 0g 무가당',
			'캘리포니아산 아몬드 사용',
			'재활용 가능한 종이팩',
		],
	},
	{
		productId: 47,
		subCategory: '가방',
		images: [
			{ src: '/images/tote.svg', alt: '리사이클 나일론 크로스백 정면' },
			{ src: '/images/tote.svg', alt: '크로스백 착용 컷' },
			{ src: INGREDIENTS_IMAGE, alt: '크로스백 소재 및 관리 정보' },
		],
		recommendFor: ['가벼운 외출', '생활 방수', '데일리 크로스'],
		description:
			'버려진 어망을 재활용한 나일론으로 만들어 가볍고, 생활 방수가 돼서 비 오는 날에도 편해요.',
		optionTitle: '색상',
		options: [
			{ id: 'black', label: '블랙', price: 31200, originalPrice: 39000 },
			{ id: 'sage', label: '세이지', price: 31200, originalPrice: 39000 },
		],
		cleanPoints: [
			'리사이클 나일론 100%',
			'PFC 무첨가 발수 코팅',
			'수선 보증 1년',
		],
	},
];
