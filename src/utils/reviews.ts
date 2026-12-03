import { reviews, reviewSummaries } from '@/data/reviews';

// 최신순
export const getReviewsByProductId = (productId: number) =>
	reviews
		.filter((review) => review.productId === productId)
		.toSorted((a, b) => b.createdAt.localeCompare(a.createdAt));

// 요약 없는 상품은 undefined
export const getReviewSummary = (productId: number) =>
	reviewSummaries.find((summary) => summary.productId === productId);
