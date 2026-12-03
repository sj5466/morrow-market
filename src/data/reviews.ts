import type { Review, ReviewSummary } from '@/types/review';

// 리뷰 api 응답 가정 (GET /products/:id/reviews)
// 전체 리뷰 수는 products의 reviewCount, 여기는 미리보기용 일부만 있음

export const reviewSummaries: ReviewSummary[] = [
	{
		productId: 1,
		breakdownTitle: '피부 타입별 리뷰',
		breakdown: [
			{ label: '수부지', percent: 42 },
			{ label: '민감성', percent: 31 },
			{ label: '건성', percent: 18 },
			{ label: '지성', percent: 9 },
		],
		keywords: ['흡수가 빨라요', '자극 없어요', '붉은기 진정'],
	},
	{
		productId: 2,
		breakdownTitle: '피부 타입별 리뷰',
		breakdown: [
			{ label: '건성', percent: 48 },
			{ label: '민감성', percent: 24 },
			{ label: '수부지', percent: 20 },
			{ label: '지성', percent: 8 },
		],
		keywords: ['보습력 좋아요', '끈적임 없어요', '속당김 해결'],
	},
	{
		productId: 3,
		breakdownTitle: '피부 타입별 리뷰',
		breakdown: [
			{ label: '민감성', percent: 38 },
			{ label: '수부지', percent: 27 },
			{ label: '지성', percent: 21 },
			{ label: '건성', percent: 14 },
		],
		keywords: ['백탁 없어요', '눈시림 없어요', '화장 잘 먹어요'],
	},
	{
		productId: 4,
		breakdownTitle: '사용 공간별 리뷰',
		breakdown: [
			{ label: '욕실', percent: 46 },
			{ label: '거실', percent: 29 },
			{ label: '드레스룸', percent: 17 },
			{ label: '현관', percent: 8 },
		],
		keywords: ['향이 은은해요', '리필이 편해요', '오래가요'],
	},
	{
		productId: 5,
		breakdownTitle: '먹는 방법별 리뷰',
		breakdown: [
			{ label: '요거트', percent: 52 },
			{ label: '우유', percent: 31 },
			{ label: '그냥', percent: 17 },
		],
		keywords: ['바삭해요', '달지 않아요', '아침 대용'],
	},
	{
		productId: 6,
		breakdownTitle: '사용 목적별 리뷰',
		breakdown: [
			{ label: '출퇴근', percent: 44 },
			{ label: '장보기', percent: 33 },
			{ label: '여행', percent: 23 },
		],
		keywords: ['튼튼해요', '노트북 들어가요', '색감 예뻐요'],
	},
	{
		productId: 7,
		breakdownTitle: '피부 타입별 리뷰',
		breakdown: [
			{ label: '수부지', percent: 45 },
			{ label: '건성', percent: 26 },
			{ label: '민감성', percent: 21 },
			{ label: '지성', percent: 8 },
		],
		keywords: ['속건조 해결', '흡수 빨라요', '순해요'],
	},
	{
		productId: 8,
		breakdownTitle: '먹는 때별 리뷰',
		breakdown: [
			{ label: '오후 간식', percent: 49 },
			{ label: '운동 전후', percent: 34 },
			{ label: '아침', percent: 17 },
		],
		keywords: ['덜 달아요', '고소해요', '휴대 편해요'],
	},
	{
		productId: 9,
		breakdownTitle: '피부 타입별 리뷰',
		breakdown: [
			{ label: '지성', percent: 33 },
			{ label: '수부지', percent: 30 },
			{ label: '민감성', percent: 22 },
			{ label: '건성', percent: 15 },
		],
		keywords: ['당김 없어요', '거품 부드러워요', '순해요'],
	},
	{
		productId: 18,
		breakdownTitle: '피부 타입별 리뷰',
		breakdown: [
			{ label: '복합성', percent: 36 },
			{ label: '지성', percent: 28 },
			{ label: '건성', percent: 22 },
			{ label: '민감성', percent: 14 },
		],
		keywords: ['톤이 밝아져요', '자극 적어요', '산뜻해요'],
	},
	{
		productId: 24,
		breakdownTitle: '사용자별 리뷰',
		breakdown: [
			{ label: '성인', percent: 71 },
			{ label: '아이', percent: 18 },
			{ label: '여행용', percent: 11 },
		],
		keywords: ['모가 부드러워요', '손잡이 튼튼해요', '플라스틱 줄여요'],
	},
	{
		productId: 36,
		breakdownTitle: '먹는 방법별 리뷰',
		breakdown: [
			{ label: '커피', percent: 41 },
			{ label: '시리얼', percent: 35 },
			{ label: '그냥', percent: 24 },
		],
		keywords: ['고소해요', '안 달아요', '속이 편해요'],
	},
	{
		productId: 47,
		breakdownTitle: '사용 목적별 리뷰',
		breakdown: [
			{ label: '데일리', percent: 55 },
			{ label: '여행', percent: 28 },
			{ label: '운동', percent: 17 },
		],
		keywords: ['가벼워요', '수납 넉넉해요', '비 와도 괜찮아요'],
	},
];

export const reviews: Review[] = [
	// 1. 시카 카밍 세럼
	{ id: 101, productId: 1, author: '송**', profileLabel: '수부지 · 민감 피부', rating: 5, option: '30ml', content: '붉은기가 올라왔을 때 바르면 금방 가라앉아요. 흡수가 빨라서 아침에도 부담 없어요.', createdAt: '2026-11-28', helpfulCount: 42 },
	{ id: 102, productId: 1, author: '김**', profileLabel: '건성 피부', rating: 4, option: '50ml', content: '끈적임 없이 가볍고, 건조한 날엔 크림을 덧바르면 좋아요.', createdAt: '2026-11-24', helpfulCount: 18 },
	{ id: 103, productId: 1, author: '이**', profileLabel: '민감성 피부', rating: 5, option: '30ml', content: '향이 없어서 좋아요. 마스크 때문에 뒤집어졌던 턱 쪽이 일주일 정도 쓰니 많이 진정됐어요.', createdAt: '2026-11-19', helpfulCount: 27 },
	{ id: 104, productId: 1, author: '박**', profileLabel: '지성 피부', rating: 4, option: '50ml', content: '여름에도 번들거리지 않아요. 보습은 조금 아쉬워서 겨울엔 크림이 꼭 필요해요.', createdAt: '2026-11-10', helpfulCount: 6 },

	// 2. 세라마이드 수분 크림
	{ id: 201, productId: 2, author: '정**', profileLabel: '건성 피부', rating: 5, option: '50ml', content: '자고 일어나도 촉촉함이 남아 있어요. 각질이 확실히 줄었어요.', createdAt: '2026-11-27', helpfulCount: 55 },
	{ id: 202, productId: 2, author: '최**', profileLabel: '수부지 피부', rating: 4, option: '100ml 대용량', content: '양 조절만 잘하면 수부지도 괜찮아요. 대용량이라 바디에도 써요.', createdAt: '2026-11-21', helpfulCount: 12 },
	{ id: 203, productId: 2, author: '한**', profileLabel: '민감성 피부', rating: 5, option: '50ml', content: '피부과 다녀온 뒤 장벽 크림으로 쓰는데 따가움이 없어요.', createdAt: '2026-11-15', helpfulCount: 31 },
	{ id: 204, productId: 2, author: '윤**', profileLabel: '지성 피부', rating: 3, option: '50ml', content: '저한테는 조금 무거워서 저녁에만 써요. 보습력 자체는 좋아요.', createdAt: '2026-11-03', helpfulCount: 4 },

	// 3. 저자극 무기자차 선크림
	{ id: 301, productId: 3, author: '강**', profileLabel: '민감성 피부', rating: 5, option: '50ml', content: '무기자차인데 백탁이 거의 없어요. 눈 주변에 발라도 시리지 않아요.', createdAt: '2026-11-26', helpfulCount: 38 },
	{ id: 302, productId: 3, author: '조**', profileLabel: '수부지 피부', rating: 4, option: '50ml × 2개', content: '톤업이 살짝 돼서 화장 안 하는 날엔 이것만 발라요.', createdAt: '2026-11-18', helpfulCount: 14 },
	{ id: 303, productId: 3, author: '임**', profileLabel: '지성 피부', rating: 4, option: '50ml', content: '오후에 조금 번들거리긴 하는데 파우더로 정리하면 괜찮아요.', createdAt: '2026-11-09', helpfulCount: 9 },
	{ id: 304, productId: 3, author: '서**', profileLabel: '건성 피부', rating: 5, option: '50ml', content: '선크림 바르면 늘 건조했는데 이건 당기지 않아요.', createdAt: '2026-10-30', helpfulCount: 11 },

	// 4. 편백 리필 디퓨저
	{ id: 401, productId: 4, author: '오**', profileLabel: '욕실에 두고 써요', rating: 5, option: '본품 200ml', content: '욕실 문 열 때마다 숲 냄새가 나요. 인공적인 향이 아니라 좋아요.', createdAt: '2026-11-25', helpfulCount: 22 },
	{ id: 402, productId: 4, author: '신**', profileLabel: '거실에 두고 써요', rating: 4, option: '리필 200ml', content: '거실은 넓어서 스틱을 다 꽂아야 향이 느껴져요. 리필이 저렴해서 좋아요.', createdAt: '2026-11-16', helpfulCount: 8 },
	{ id: 403, productId: 4, author: '권**', profileLabel: '드레스룸에 두고 써요', rating: 5, option: '본품 200ml', content: '옷에 은은하게 배어서 좋아요. 두 달째 쓰는데 아직 반 정도 남았어요.', createdAt: '2026-11-04', helpfulCount: 15 },

	// 5. 오트 그래놀라
	{ id: 501, productId: 5, author: '황**', profileLabel: '요거트랑 먹어요', rating: 5, option: '500g × 2개', content: '요거트에 넣어도 금방 눅눅해지지 않아요. 단맛이 적당해요.', createdAt: '2026-11-28', helpfulCount: 33 },
	{ id: 502, productId: 5, author: '안**', profileLabel: '우유랑 먹어요', rating: 4, option: '500g × 1개', content: '시리얼보다 덜 달아서 아이들도 잘 먹어요. 견과류가 조금 더 많으면 좋겠어요.', createdAt: '2026-11-20', helpfulCount: 10 },
	{ id: 503, productId: 5, author: '송**', profileLabel: '그냥 먹어요', rating: 5, option: '500g × 1개', content: '과자 대신 집어 먹기 좋아요. 귀리가 바삭하게 잘 구워졌어요.', createdAt: '2026-11-08', helpfulCount: 7 },

	// 6. 오가닉 코튼 토트백
	{ id: 601, productId: 6, author: '유**', profileLabel: '출퇴근용', rating: 5, option: '아이보리', content: '13인치 노트북이랑 도시락까지 들어가요. 천이 두꺼워서 모양이 잘 잡혀요.', createdAt: '2026-11-23', helpfulCount: 19 },
	{ id: 602, productId: 6, author: '문**', profileLabel: '장보기용', rating: 4, option: '포레스트 그린', content: '색이 사진보다 조금 진해요. 장바구니로 쓰기 딱 좋은 크기예요.', createdAt: '2026-11-12', helpfulCount: 6 },
	{ id: 603, productId: 6, author: '양**', profileLabel: '여행용', rating: 5, option: '아이보리', content: '세탁해도 줄어들지 않았어요. 여행 갈 때 보조 가방으로 챙겨요.', createdAt: '2026-10-29', helpfulCount: 4 },

	// 7. 병풀 수분 앰플
	{ id: 701, productId: 7, author: '배**', profileLabel: '수부지 피부', rating: 5, option: '50ml', content: '겉은 번들거리는데 속은 당기는 피부라 고민이었는데, 이걸로 많이 좋아졌어요.', createdAt: '2026-11-27', helpfulCount: 29 },
	{ id: 702, productId: 7, author: '백**', profileLabel: '건성 피부', rating: 4, option: '100ml', content: '수분감은 좋은데 건성이라 크림은 꼭 덧발라야 해요.', createdAt: '2026-11-17', helpfulCount: 8 },
	{ id: 703, productId: 7, author: '허**', profileLabel: '민감성 피부', rating: 5, option: '50ml', content: '에탄올이 없어서 그런지 바를 때 화한 느낌이 없어요.', createdAt: '2026-11-06', helpfulCount: 13 },

	// 8. 저당 그래놀라 바
	{ id: 801, productId: 8, author: '남**', profileLabel: '오후 간식', rating: 5, option: '30입', content: '회사 서랍에 두고 오후에 하나씩 먹어요. 덜 달아서 질리지 않아요.', createdAt: '2026-11-26', helpfulCount: 17 },
	{ id: 802, productId: 8, author: '노**', profileLabel: '운동 전후', rating: 4, option: '10입', content: '운동 전에 먹기 딱 좋은 크기예요. 조금 딱딱한 편이에요.', createdAt: '2026-11-13', helpfulCount: 5 },
	{ id: 803, productId: 8, author: '심**', profileLabel: '아침 대용', rating: 4, option: '10입', content: '바쁜 아침에 커피랑 같이 먹어요. 고소해서 좋아요.', createdAt: '2026-11-02', helpfulCount: 3 },

	// 9. 약산성 젤 클렌저
	{ id: 901, productId: 9, author: '고**', profileLabel: '지성 피부', rating: 5, option: '200ml + 리필 200ml', content: '세안 후에 당기지 않는데 개운해요. 리필 포함이라 가성비도 좋아요.', createdAt: '2026-11-29', helpfulCount: 36 },
	{ id: 902, productId: 9, author: '장**', profileLabel: '수부지 피부', rating: 5, option: '200ml', content: '아침 세안용으로 써요. 거품이 부드러워서 손으로 문질러도 자극이 없어요.', createdAt: '2026-11-22', helpfulCount: 21 },
	{ id: 903, productId: 9, author: '전**', profileLabel: '민감성 피부', rating: 4, option: '200ml', content: '순한데 화장은 잘 안 지워져서 클렌징 오일 다음에 써요.', createdAt: '2026-11-11', helpfulCount: 9 },
	{ id: 904, productId: 9, author: '홍**', profileLabel: '건성 피부', rating: 4, option: '200ml', content: '건성인데도 세안 후 바로 보습 안 해도 될 정도로 촉촉해요.', createdAt: '2026-10-31', helpfulCount: 5 },

	// 18. 비타민 C 브라이트닝 세럼
	{ id: 1801, productId: 18, author: '하**', profileLabel: '복합성 피부', rating: 5, option: '30ml', content: '한 달 정도 쓰니 피부톤이 확실히 맑아졌어요. 따가움도 거의 없어요.', createdAt: '2026-11-25', helpfulCount: 24 },
	{ id: 1802, productId: 18, author: '곽**', profileLabel: '지성 피부', rating: 4, option: '30ml × 2개', content: '산뜻해서 지성 피부도 부담 없어요. 갈색병이라 보관하기 편해요.', createdAt: '2026-11-14', helpfulCount: 7 },
	{ id: 1803, productId: 18, author: '성**', profileLabel: '민감성 피부', rating: 3, option: '30ml', content: '처음 며칠은 살짝 따끔했어요. 격일로 쓰니까 괜찮아졌어요.', createdAt: '2026-11-05', helpfulCount: 12 },

	// 24. 대나무 칫솔
	{ id: 2401, productId: 24, author: '차**', profileLabel: '가족이 같이 써요', rating: 5, option: '12입', content: '모가 부드러워서 잇몸이 예민한 저도 잘 써요. 가족용으로 12입 샀어요.', createdAt: '2026-11-24', helpfulCount: 15 },
	{ id: 2402, productId: 24, author: '주**', profileLabel: '여행용', rating: 4, option: '4입', content: '손잡이가 물에 젖어도 금방 말라요. 케이스가 따로 없는 건 아쉬워요.', createdAt: '2026-11-07', helpfulCount: 4 },

	// 36. 무가당 아몬드 밀크
	{ id: 3601, productId: 36, author: '우**', profileLabel: '커피에 넣어요', rating: 5, option: '1L × 6개', content: '라떼 만들면 고소해요. 우유 마시면 속이 불편했는데 이건 괜찮아요.', createdAt: '2026-11-28', helpfulCount: 26 },
	{ id: 3602, productId: 36, author: '구**', profileLabel: '시리얼이랑 먹어요', rating: 5, option: '1L × 12개', content: '무가당이라 그래놀라랑 먹어도 너무 달지 않아요.', createdAt: '2026-11-19', helpfulCount: 11 },
	{ id: 3603, productId: 36, author: '민**', profileLabel: '그냥 마셔요', rating: 4, option: '1L × 6개', content: '처음엔 밍밍했는데 차갑게 마시니까 괜찮아요.', createdAt: '2026-11-01', helpfulCount: 3 },

	// 47. 리사이클 나일론 크로스백
	{ id: 4701, productId: 47, author: '나**', profileLabel: '데일리용', rating: 5, option: '블랙', content: '정말 가벼워요. 휴대폰, 지갑, 파우치까지 다 들어가요.', createdAt: '2026-11-27', helpfulCount: 20 },
	{ id: 4702, productId: 47, author: '탁**', profileLabel: '여행용', rating: 4, option: '세이지', content: '비 오는 날 메고 다녔는데 안쪽이 젖지 않았어요. 세이지 색이 사진이랑 같아요.', createdAt: '2026-11-15', helpfulCount: 9 },
	{ id: 4703, productId: 47, author: '마**', profileLabel: '운동할 때', rating: 4, option: '블랙', content: '러닝할 때도 흔들림이 적어요. 끈 길이 조절이 조금 뻑뻑해요.', createdAt: '2026-11-04', helpfulCount: 2 },
];
