const Detail = () => {
	return (
		<main className="relative -mt-9 mx-auto flex max-w-[1200px] flex-col gap-10 rounded-t-[36px] bg-ivory px-5 pb-36 pt-7 md:mt-0 md:gap-12 md:rounded-none md:px-6 md:pb-20">
			<span className="hidden text-[13px] text-sub md:block">
				홈 › 뷰티 › 세럼 · 앰플
			</span>

			<div className="flex flex-col gap-[clamp(24px,5vw,64px)] md:flex-row md:items-start">
				{/* 데스크톱 갤러리 */}
				<section
					aria-label="상품 이미지"
					className="hidden flex-1 flex-col gap-4 md:flex"
				>
					<div className="flex aspect-square items-center justify-center rounded-[40px] bg-mint-50">
						<div className="flex aspect-[3/4] w-[58%] items-center justify-center rounded-full bg-surface">
							<img
								src="/images/serum.svg"
								alt="시카 카밍 세럼 30ml"
								className="w-[72%]"
							/>
						</div>
					</div>
					<div className="grid grid-cols-4 gap-3">
						<button
							type="button"
							aria-label="이미지 1"
							aria-pressed="true"
							className="flex aspect-square items-center justify-center rounded-[20px] border-2 border-primary bg-mint-50"
						>
							<img src="/images/serum.svg" alt="" className="w-1/2" />
						</button>
						<button
							type="button"
							aria-label="이미지 2"
							aria-pressed="false"
							className="flex aspect-square items-center justify-center rounded-[20px] border border-line bg-[#F4F3EE]"
						>
							<img src="/images/cream.svg" alt="" className="w-1/2" />
						</button>
						<button
							type="button"
							aria-label="이미지 3"
							aria-pressed="false"
							className="flex aspect-square items-center justify-center rounded-[20px] border border-line bg-[#F4F3EE]"
						>
							<img src="/images/tube.svg" alt="" className="w-1/2" />
						</button>
						<button
							type="button"
							aria-label="이미지 4"
							aria-pressed="false"
							className="flex aspect-square items-center justify-center rounded-[20px] border border-line bg-[#F4F3EE]"
						>
							<span className="text-xs text-sub">성분표</span>
						</button>
					</div>
				</section>

				{/* 상품 정보 (모바일·데스크톱 공통) */}
				<section
					aria-label="상품 정보"
					className="flex flex-1 flex-col gap-[22px]"
				>
					<div className="flex flex-col gap-2.5">
						<div className="flex flex-wrap items-center justify-between gap-2 md:justify-start">
							<span className="text-[13px] text-sub md:text-sm">그린로우</span>
							<span className="rounded-full bg-primary px-2.5 py-1 font-mono text-[11px] tracking-[0.08em] text-white">
								MY SKIN MATCH 96%
							</span>
						</div>
						<h1 className="text-[22px] font-bold leading-tight md:text-[clamp(24px,2.6vw,32px)]">
							시카 카밍 세럼
						</h1>
						<p className="text-[13px] text-sub md:text-sm">
							★ 4.8 · 리뷰 1,204개
						</p>
						<div className="mt-1 flex items-baseline gap-2.5">
							<strong className="text-[22px] text-sale md:text-[28px]">
								25%
							</strong>
							<strong className="text-[22px] md:text-[28px]">18,600원</strong>
							<span className="text-sm text-sub line-through md:text-[15px]">
								24,800원
							</span>
						</div>
					</div>

					<div className="flex flex-col gap-2.5 rounded-3xl border border-line bg-surface p-4">
						<h2 className="text-sm font-bold">이런 피부에 추천해요</h2>
						<div className="flex flex-wrap gap-1.5">
							<span className="rounded-full bg-mint-100 px-3 py-1 text-xs text-primary">
								수부지
							</span>
							<span className="rounded-full bg-mint-100 px-3 py-1 text-xs text-primary">
								민감 · 진정
							</span>
							<span className="rounded-full bg-mint-100 px-3 py-1 text-xs text-primary">
								무향
							</span>
							<span className="rounded-full bg-mint-100 px-3 py-1 text-xs text-primary">
								저자극 테스트 완료
							</span>
						</div>
						<p className="text-[13px] leading-relaxed text-sub">
							병풀 추출물이 붉어진 피부를 진정시키고, 가벼운 제형이라 수부지
							피부에도 답답하지 않아요.
						</p>
					</div>

					<fieldset className="flex flex-col">
						<legend className="mb-2.5 text-[15px] font-bold">용량</legend>
						<div className="grid grid-cols-2 gap-2.5">
							<button
								type="button"
								aria-pressed="true"
								className="flex flex-col gap-0.5 rounded-[20px] border-[1.5px] border-primary bg-mint-50 px-4 py-3.5 text-left"
							>
								<strong className="text-[15px]">30ml</strong>
								<span className="text-[13px] text-sub">18,600원</span>
							</button>
							<button
								type="button"
								aria-pressed="false"
								className="flex flex-col gap-0.5 rounded-[20px] border-[1.5px] border-line bg-surface px-4 py-3.5 text-left"
							>
								<strong className="text-[15px]">50ml</strong>
								<span className="text-[13px] text-sub">26,100원</span>
							</button>
						</div>
					</fieldset>

					<div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-line bg-surface py-3 pl-5 pr-3">
						<span className="text-[15px] font-bold md:hidden">수량</span>
						<div className="flex items-center gap-1 md:order-first">
							<button
								type="button"
								aria-label="수량 줄이기"
								className="flex size-11 items-center justify-center rounded-full bg-mint-50"
							>
								<svg
									className="size-4"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="2.2"
									strokeLinecap="round"
									strokeLinejoin="round"
									aria-hidden="true"
								>
									<path d="M5 12h14" />
								</svg>
							</button>
							<span aria-live="polite" className="w-10 text-center font-bold">
								1
							</span>
							<button
								type="button"
								aria-label="수량 늘리기"
								className="flex size-11 items-center justify-center rounded-full bg-mint-50"
							>
								<svg
									className="size-4"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="2.2"
									strokeLinecap="round"
									strokeLinejoin="round"
									aria-hidden="true"
								>
									<path d="M12 5v14M5 12h14" />
								</svg>
							</button>
						</div>
						<p className="hidden text-sm text-sub md:block">
							총 상품 금액{' '}
							<strong className="ml-1.5 text-[22px] text-ink">18,600원</strong>
						</p>
					</div>

					{/* 데스크톱 구매 버튼 (모바일은 하단 고정 바) */}
					<div className="hidden gap-2.5 md:flex">
						<button
							type="button"
							aria-label="찜하기"
							aria-pressed="false"
							className="flex size-14 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-primary"
						>
							<svg
								className="size-[22px]"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="1.8"
								strokeLinecap="round"
								strokeLinejoin="round"
								aria-hidden="true"
							>
								<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
							</svg>
						</button>
						<a
							href="/cart.html"
							className="flex h-14 flex-1 items-center justify-center rounded-full border-[1.5px] border-primary font-bold text-primary"
						>
							장바구니
						</a>
						<a
							href="/cart.html"
							className="flex h-14 flex-[1.3] items-center justify-center rounded-full bg-primary font-bold text-white"
						>
							바로 구매
						</a>
					</div>
					<p className="hidden text-[13px] text-sub md:block">
						3만원 이상 무료배송 · 오늘 14시 전 주문 시 내일 도착
					</p>
				</section>
			</div>

			{/* 상세 탭 */}
			<section className="flex flex-col gap-6">
				<div
					role="tablist"
					aria-label="상품 상세 정보"
					className="scroll-row flex gap-1.5 overflow-x-auto border-b border-line"
				>
					<button
						type="button"
						role="tab"
						aria-selected="true"
						className="h-[52px] shrink-0 px-5 text-[15px] font-bold shadow-[inset_0_-2px_0_var(--color-primary)]"
					>
						상세 정보
					</button>
					<button
						type="button"
						role="tab"
						aria-selected="false"
						className="h-[52px] shrink-0 px-5 text-[15px] text-sub"
					>
						리뷰 1,204
					</button>
					<button
						type="button"
						role="tab"
						aria-selected="false"
						className="h-[52px] shrink-0 px-5 text-[15px] text-sub"
					>
						배송 · 교환
					</button>
				</div>

				<div
					role="tabpanel"
					className="relative overflow-hidden rounded-[32px] bg-forest p-4 md:rounded-[36px] md:p-[clamp(20px,4vw,48px)]"
				>
					<picture>
						<source
							media="(min-width: 768px)"
							srcSet="/images/foliage-wide.jpg"
						/>
						<img
							src="/images/foliage.jpg"
							alt=""
							className="absolute inset-0 size-full object-cover"
						/>
					</picture>
					<div className="glass relative flex max-w-[640px] flex-col gap-4 rounded-[28px] p-6 md:p-7">
						<span className="font-mono text-xs tracking-[0.24em]">
							CLEAN POINT
						</span>
						<h2 className="text-glow text-xl font-bold leading-snug md:text-[22px]">
							이 상품이 모로우 클린 기준을 통과한 이유
						</h2>
						<ol className="flex list-decimal flex-col gap-2.5 pl-5 text-[15px] leading-relaxed">
							<li>병풀 추출물 중심의 단순한 성분 구성</li>
							<li>인공 향료 · 색소를 넣지 않은 무향 포뮬러</li>
							<li>민감 피부 대상 저자극 테스트 완료</li>
						</ol>
					</div>
				</div>

				<div className="flex items-baseline justify-between pt-2">
					<h2 className="text-[17px] font-bold">리뷰 1,204</h2>
					<a href="#" className="text-[13px] text-sub">
						전체보기
					</a>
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
			</section>
		</main>
	);
};

export default Detail;
