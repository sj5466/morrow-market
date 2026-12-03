import { formatNumber } from '@/utils/price';
import StarRating from '@/components/common/StarRating';

/**
 * DetailReviewSection 컴포넌트
 * 상품 상세 페이지의 리뷰 섹션을 렌더링합니다.
 */
const DetailReviewSection = ({ reviewCount }: { reviewCount: number }) => {
	return (
		<div>
			<section
				id="section-review"
				aria-labelledby="section-review-title"
				className="flex scroll-mt-[68px] md:scroll-mt-[142px] flex-col gap-5"
			>
				<div className="flex items-baseline justify-between">
					<h2
						id="section-review-title"
						className="text-[17px] font-bold md:text-lg"
					>
						리뷰 {formatNumber(reviewCount)}
					</h2>
					<a href="#" className="text-[13px] text-sub">
						전체보기
					</a>
				</div>

				{/* 리뷰 요약 */}
				<div className="grid gap-5 rounded-3xl border border-line bg-surface p-5 md:grid-cols-[200px_1fr] md:gap-8 md:p-7">
					<div className="flex flex-col items-center justify-center gap-1.5 rounded-[20px] bg-mint-50 py-5">
						<strong className="text-4xl">4.8</strong>
						<StarRating rating={4.8} size="size-5" />
						<span className="label-hidden">5점 만점에 4.8점</span>
						<span className="text-[13px] text-sub">
							리뷰 {formatNumber(reviewCount)}개
						</span>
					</div>

					<div className="flex flex-col gap-4">
						<h3 className="text-sm font-bold">피부 타입별 리뷰</h3>
						<ul className="flex flex-col gap-2.5 text-[13px]">
							<li className="grid grid-cols-[56px_1fr_40px] items-center gap-3">
								<span>수부지</span>
								<span className="h-2 overflow-hidden rounded-full bg-mint-100">
									<span
										className="block h-full rounded-full bg-primary"
										style={{ width: '42%' }}
									/>
								</span>
								<span className="text-right text-sub">42%</span>
							</li>
							<li className="grid grid-cols-[56px_1fr_40px] items-center gap-3">
								<span>민감성</span>
								<span className="h-2 overflow-hidden rounded-full bg-mint-100">
									<span
										className="block h-full rounded-full bg-primary"
										style={{ width: '31%' }}
									/>
								</span>
								<span className="text-right text-sub">31%</span>
							</li>
							<li className="grid grid-cols-[56px_1fr_40px] items-center gap-3">
								<span>건성</span>
								<span className="h-2 overflow-hidden rounded-full bg-mint-100">
									<span
										className="block h-full rounded-full bg-primary"
										style={{ width: '18%' }}
									/>
								</span>
								<span className="text-right text-sub">18%</span>
							</li>
							<li className="grid grid-cols-[56px_1fr_40px] items-center gap-3">
								<span>지성</span>
								<span className="h-2 overflow-hidden rounded-full bg-mint-100">
									<span
										className="block h-full rounded-full bg-primary"
										style={{ width: '9%' }}
									/>
								</span>
								<span className="text-right text-sub">9%</span>
							</li>
						</ul>
						<div className="flex flex-wrap gap-1.5">
							<span className="rounded-full bg-mint-100 px-3 py-1 text-xs text-primary">
								# 흡수가 빨라요
							</span>
							<span className="rounded-full bg-mint-100 px-3 py-1 text-xs text-primary">
								# 자극 없어요
							</span>
							<span className="rounded-full bg-mint-100 px-3 py-1 text-xs text-primary">
								# 붉은기 진정
							</span>
						</div>
					</div>
				</div>

				<div className="grid gap-3 md:grid-cols-2 md:gap-4">
					<article className="flex flex-col gap-2 rounded-3xl border border-line bg-surface p-5">
						<p className="flex justify-between text-xs text-sub md:text-[13px]">
							<span>수부지 · 민감 피부</span>
							<span>★ 5</span>
						</p>
						<p className="leading-relaxed">
							[리뷰 예시] 붉은기가 올라왔을 때 바르면 금방 가라앉아요. 흡수가
							빨라서 아침에도 부담 없어요.
						</p>
					</article>
					<article className="flex flex-col gap-2 rounded-3xl border border-line bg-surface p-5">
						<p className="flex justify-between text-xs text-sub md:text-[13px]">
							<span>건성 피부</span>
							<span>★ 4</span>
						</p>
						<p className="leading-relaxed">
							[리뷰 예시] 끈적임 없이 가볍고, 건조한 날엔 크림을 덧바르면
							좋아요.
						</p>
					</article>
				</div>

				<button
					type="button"
					className="mx-auto h-12 rounded-full border border-line bg-surface px-8 text-sm font-medium hover:bg-mint-50"
				>
					리뷰 더보기
				</button>
			</section>
		</div>
	);
};

export default DetailReviewSection;
