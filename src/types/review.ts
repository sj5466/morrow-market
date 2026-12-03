export interface Review {
	id: number;
	productId: number;
	// 이름 일부 가림 (송**)
	author: string;
	// 뷰티는 피부 타입, 그 외는 사용 목적 (수부지 · 민감 피부, 아침 대용 등)
	profileLabel: string;
	rating: 1 | 2 | 3 | 4 | 5;
	// 구매한 옵션 (productDetails의 option label)
	option: string;
	content: string;
	createdAt: string;
	helpfulCount: number;
}

export interface ReviewBreakdown {
	label: string;
	percent: number;
}

// 리뷰 요약 (평균 별점, 리뷰 수는 products에 있음)
export interface ReviewSummary {
	productId: number;
	// 피부 타입별 리뷰, 사용 목적별 리뷰 등
	breakdownTitle: string;
	breakdown: ReviewBreakdown[];
	keywords: string[];
}
