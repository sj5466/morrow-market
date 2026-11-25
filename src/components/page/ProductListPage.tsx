function List() {
	return (
		<>
			<div className="hidden flex-col gap-1.5 md:flex">
				<span className="text-[13px] text-sub">홈 › 전체 상품</span>
				<h1 className="text-3xl font-bold">전체 상품</h1>
				<p className="text-sm text-sub">
					모로우의 클린 기준을 통과한 모든 상품이에요.
				</p>
			</div>

			{/* 모바일 필터: 카테고리 탭 + 칩 + 정렬 */}
			<div className="flex flex-col gap-3.5 md:hidden">
				<div
					role="tablist"
					aria-label="카테고리"
					className="flex gap-1.5 rounded-full border border-line bg-surface p-1"
				>
					<button
						type="button"
						role="tab"
						aria-selected="true"
						className="h-10 flex-1 rounded-full text-[13px] font-medium bg-primary text-white"
					>
						전체
					</button>
					<button
						type="button"
						role="tab"
						aria-selected="false"
						className="h-10 flex-1 rounded-full text-[13px] font-medium text-ink"
					>
						뷰티
					</button>
					<button
						type="button"
						role="tab"
						aria-selected="false"
						className="h-10 flex-1 rounded-full text-[13px] font-medium text-ink"
					>
						생활
					</button>
					<button
						type="button"
						role="tab"
						aria-selected="false"
						className="h-10 flex-1 rounded-full text-[13px] font-medium text-ink"
					>
						식품
					</button>
					<button
						type="button"
						role="tab"
						aria-selected="false"
						className="h-10 flex-1 rounded-full text-[13px] font-medium text-ink"
					>
						패션
					</button>
				</div>
				<div className="flex items-center gap-2">
					<button
						type="button"
						aria-pressed="false"
						className="flex h-9 items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 text-[13px]"
					>
						<svg
							className="size-3.5"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round"
							aria-hidden="true"
						>
							<path d="M6 18c0-8 5-12 13-12 0 8-4 13-12 13" />
							<path d="M6 18l7-7" />
						</svg>
						내 피부 맞춤
					</button>
					<button
						type="button"
						aria-pressed="false"
						className="h-9 rounded-full border border-line bg-surface px-3.5 text-[13px]"
					>
						할인 상품
					</button>
					<label className="ml-auto">
						<span className="label-hidden">정렬</span>
						<select className="h-9 bg-transparent text-[13px] text-ink">
							<option>인기순</option>
							<option>낮은 가격순</option>
							<option>높은 가격순</option>
							<option>리뷰 많은순</option>
						</select>
					</label>
				</div>
				<p className="text-[13px] text-sub">
					총 <strong className="text-ink">8</strong>개 상품
				</p>
			</div>

			<div className="flex items-start gap-8">
				{/* 데스크톱 필터 사이드바 */}
				<aside
					aria-label="필터"
					className="hidden w-[240px] shrink-0 flex-col gap-4 md:flex"
				>
					<section className="flex flex-col gap-1.5 rounded-3xl border border-line bg-surface p-[18px]">
						<h2 className="mb-1.5 text-[15px] font-bold">카테고리</h2>
						<ul className="flex flex-col gap-1.5">
							<li>
								<button
									type="button"
									aria-pressed="true"
									className="flex h-10 w-full items-center justify-between rounded-xl px-3 text-sm bg-mint-100 font-bold text-primary"
								>
									<span>전체</span>
									<span className="text-xs font-normal text-sub">8</span>
								</button>
							</li>
							<li>
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 w-full items-center justify-between rounded-xl px-3 text-sm hover:bg-mint-50"
								>
									<span>뷰티</span>
									<span className="text-xs font-normal text-sub">4</span>
								</button>
							</li>
							<li>
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 w-full items-center justify-between rounded-xl px-3 text-sm hover:bg-mint-50"
								>
									<span>생활</span>
									<span className="text-xs font-normal text-sub">1</span>
								</button>
							</li>
							<li>
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 w-full items-center justify-between rounded-xl px-3 text-sm hover:bg-mint-50"
								>
									<span>식품</span>
									<span className="text-xs font-normal text-sub">2</span>
								</button>
							</li>
							<li>
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 w-full items-center justify-between rounded-xl px-3 text-sm hover:bg-mint-50"
								>
									<span>패션</span>
									<span className="text-xs font-normal text-sub">1</span>
								</button>
							</li>
						</ul>
					</section>
					<section className="relative overflow-hidden rounded-3xl bg-forest p-[18px] text-white">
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
						<div className="glass absolute inset-0 rounded-3xl border-0 shadow-none"></div>
						<div className="relative flex flex-col gap-2.5">
							<span className="font-mono text-[11px] tracking-[0.22em]">
								MY SKIN PLAN
							</span>
							<strong className="text-[15px]">수부지 · 민감 피부</strong>
							<button
								type="button"
								role="switch"
								aria-checked="false"
								className="glass-btn flex h-11 items-center justify-between rounded-full pl-4 pr-1.5 text-sm"
							>
								내 피부 맞춤만 보기
								<span className="flex h-7 w-11 items-center rounded-full bg-white/30 p-[3px]">
									<span className="size-[22px] rounded-full bg-white"></span>
								</span>
							</button>
						</div>
					</section>
					<section className="flex flex-col gap-3 rounded-3xl border border-line bg-surface p-[18px]">
						<h2 className="text-[15px] font-bold">가격대</h2>
						<div className="flex flex-wrap gap-2">
							<button
								type="button"
								className="h-9 rounded-full border border-line px-3 text-[13px]"
							>
								1만원 이하
							</button>
							<button
								type="button"
								className="h-9 rounded-full border border-line px-3 text-[13px]"
							>
								1–3만원
							</button>
							<button
								type="button"
								className="h-9 rounded-full border border-line px-3 text-[13px]"
							>
								3만원 이상
							</button>
						</div>
					</section>
				</aside>

				<section
					aria-label="상품 목록"
					className="flex min-w-0 flex-1 flex-col gap-[18px]"
				>
					<div className="hidden items-center justify-between md:flex">
						<p className="text-sm text-sub">
							총 <strong className="text-ink">8</strong>개
						</p>
						<label>
							<span className="label-hidden">정렬</span>
							<select className="h-10 rounded-full border border-line bg-surface px-3.5 text-sm text-ink md:px-4">
								<option>인기순</option>
								<option>낮은 가격순</option>
								<option>높은 가격순</option>
								<option>리뷰 많은순</option>
							</select>
						</label>
					</div>
					<ul className="grid grid-cols-2 gap-x-3 gap-y-[18px] md:gap-x-[18px] md:gap-y-7 lg:grid-cols-3 xl:grid-cols-4">
						<li className="flex flex-col gap-2.5">
							<div className="relative">
								<a
									href="/product.html"
									className="flex aspect-[4/5] items-center justify-center rounded-full bg-mint-50"
								>
									<img
										src="/images/serum.svg"
										alt="시카 카밍 세럼 30ml"
										className="w-[56%]"
									/>
								</a>
								<span className="pointer-events-none absolute left-1/2 top-4 -translate-x-1/2 font-mono text-[10px] tracking-[0.1em] text-sub md:top-5 md:text-[11px]">
									FOR YOU
								</span>
								<button
									type="button"
									aria-label="찜하기"
									aria-pressed="false"
									className="absolute bottom-1.5 right-0.5 flex size-11 items-center justify-center rounded-full border border-line bg-surface text-sub"
								>
									<svg
										className="size-5"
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
							</div>
							<div className="flex flex-col gap-1 px-1">
								<span className="self-start rounded-full bg-mint-100 px-2.5 py-0.5 text-[11px] text-primary">
									저자극
								</span>
								<span className="text-xs text-sub md:text-[13px]">
									그린로우
								</span>
								<a
									href="/product.html"
									className="text-sm leading-snug md:text-[15px]"
								>
									시카 카밍 세럼 30ml
								</a>
								<p className="text-[15px] font-bold md:text-base">
									<span className="text-sale">25%</span> 18,600원
								</p>
								<p className="text-xs text-sub">★ 4.8 (1,204) · ♥ 320</p>
							</div>
						</li>
						<li className="flex flex-col gap-2.5">
							<div className="relative">
								<a
									href="/product.html"
									className="flex aspect-[4/5] items-center justify-center rounded-full bg-mint-50"
								>
									<img
										src="/images/cream.svg"
										alt="세라마이드 수분 크림"
										className="w-[56%]"
									/>
								</a>
								<span className="pointer-events-none absolute left-1/2 top-4 -translate-x-1/2 font-mono text-[10px] tracking-[0.1em] text-sub md:top-5 md:text-[11px]">
									BEST
								</span>
								<button
									type="button"
									aria-label="찜 해제"
									aria-pressed="true"
									className="absolute bottom-1.5 right-0.5 flex size-11 items-center justify-center rounded-full border border-line bg-surface text-primary"
								>
									<svg
										className="size-5"
										viewBox="0 0 24 24"
										fill="currentColor"
										stroke="currentColor"
										strokeWidth="1.8"
										strokeLinecap="round"
										strokeLinejoin="round"
										aria-hidden="true"
									>
										<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
									</svg>
								</button>
							</div>
							<div className="flex flex-col gap-1 px-1">
								<span className="self-start rounded-full bg-mint-100 px-2.5 py-0.5 text-[11px] text-primary">
									클린뷰티
								</span>
								<span className="text-xs text-sub md:text-[13px]">
									퓨어데이
								</span>
								<a
									href="/product.html"
									className="text-sm leading-snug md:text-[15px]"
								>
									세라마이드 수분 크림
								</a>
								<p className="text-[15px] font-bold md:text-base">
									<span className="text-sale">30%</span> 21,700원
								</p>
								<p className="text-xs text-sub">★ 4.9 (2,381) · ♥ 846</p>
							</div>
						</li>
						<li className="flex flex-col gap-2.5">
							<div className="relative">
								<a
									href="/product.html"
									className="flex aspect-[4/5] items-center justify-center rounded-full bg-mint-50"
								>
									<img
										src="/images/tube.svg"
										alt="저자극 무기자차 선크림"
										className="w-[56%]"
									/>
								</a>
								<span className="pointer-events-none absolute left-1/2 top-4 -translate-x-1/2 font-mono text-[10px] tracking-[0.1em] text-sub md:top-5 md:text-[11px]">
									NEW
								</span>
								<button
									type="button"
									aria-label="찜하기"
									aria-pressed="false"
									className="absolute bottom-1.5 right-0.5 flex size-11 items-center justify-center rounded-full border border-line bg-surface text-sub"
								>
									<svg
										className="size-5"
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
							</div>
							<div className="flex flex-col gap-1 px-1">
								<span className="self-start rounded-full bg-mint-100 px-2.5 py-0.5 text-[11px] text-primary">
									저자극
								</span>
								<span className="text-xs text-sub md:text-[13px]">
									선모로우
								</span>
								<a
									href="/product.html"
									className="text-sm leading-snug md:text-[15px]"
								>
									저자극 무기자차 선크림
								</a>
								<p className="text-[15px] font-bold md:text-base">
									<span className="text-sale">15%</span> 16,100원
								</p>
								<p className="text-xs text-sub">★ 4.7 (874) · ♥ 233</p>
							</div>
						</li>
						<li className="flex flex-col gap-2.5">
							<div className="relative">
								<a
									href="/product.html"
									className="flex aspect-[4/5] items-center justify-center rounded-full bg-mint-50"
								>
									<img
										src="/images/diffuser.svg"
										alt="편백 리필 디퓨저"
										className="w-[56%]"
									/>
								</a>
								<span className="pointer-events-none absolute left-1/2 top-4 -translate-x-1/2 font-mono text-[10px] tracking-[0.1em] text-sub md:top-5 md:text-[11px]">
									NEW
								</span>
								<button
									type="button"
									aria-label="찜하기"
									aria-pressed="false"
									className="absolute bottom-1.5 right-0.5 flex size-11 items-center justify-center rounded-full border border-line bg-surface text-sub"
								>
									<svg
										className="size-5"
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
							</div>
							<div className="flex flex-col gap-1 px-1">
								<span className="self-start rounded-full bg-mint-100 px-2.5 py-0.5 text-[11px] text-primary">
									리필 가능
								</span>
								<span className="text-xs text-sub md:text-[13px]">하루결</span>
								<a
									href="/product.html"
									className="text-sm leading-snug md:text-[15px]"
								>
									편백 리필 디퓨저
								</a>
								<p className="text-[15px] font-bold md:text-base">
									<span className="text-sale">10%</span> 24,000원
								</p>
								<p className="text-xs text-sub">★ 4.6 (318) · ♥ 152</p>
							</div>
						</li>
						<li className="flex flex-col gap-2.5">
							<div className="relative">
								<a
									href="/product.html"
									className="flex aspect-[4/5] items-center justify-center rounded-full bg-mint-50"
								>
									<img
										src="/images/granola.svg"
										alt="오트 그래놀라 500g"
										className="w-[56%]"
									/>
								</a>
								<span className="pointer-events-none absolute left-1/2 top-4 -translate-x-1/2 font-mono text-[10px] tracking-[0.1em] text-sub md:top-5 md:text-[11px]">
									BEST
								</span>
								<button
									type="button"
									aria-label="찜하기"
									aria-pressed="false"
									className="absolute bottom-1.5 right-0.5 flex size-11 items-center justify-center rounded-full border border-line bg-surface text-sub"
								>
									<svg
										className="size-5"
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
							</div>
							<div className="flex flex-col gap-1 px-1">
								<span className="self-start rounded-full bg-mint-100 px-2.5 py-0.5 text-[11px] text-primary">
									유기농
								</span>
								<span className="text-xs text-sub md:text-[13px]">
									모로우 키친
								</span>
								<a
									href="/product.html"
									className="text-sm leading-snug md:text-[15px]"
								>
									오트 그래놀라 500g
								</a>
								<p className="text-[15px] font-bold md:text-base">8,900원</p>
								<p className="text-xs text-sub">★ 4.7 (962) · ♥ 410</p>
							</div>
						</li>
						<li className="flex flex-col gap-2.5">
							<div className="relative">
								<a
									href="/product.html"
									className="flex aspect-[4/5] items-center justify-center rounded-full bg-mint-50"
								>
									<img
										src="/images/tote.svg"
										alt="오가닉 코튼 토트백"
										className="w-[56%]"
									/>
								</a>
								<span className="pointer-events-none absolute left-1/2 top-4 -translate-x-1/2 font-mono text-[10px] tracking-[0.1em] text-sub md:top-5 md:text-[11px]">
									NEW
								</span>
								<button
									type="button"
									aria-label="찜하기"
									aria-pressed="false"
									className="absolute bottom-1.5 right-0.5 flex size-11 items-center justify-center rounded-full border border-line bg-surface text-sub"
								>
									<svg
										className="size-5"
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
							</div>
							<div className="flex flex-col gap-1 px-1">
								<span className="self-start rounded-full bg-mint-100 px-2.5 py-0.5 text-[11px] text-primary">
									오가닉 코튼
								</span>
								<span className="text-xs text-sub md:text-[13px]">
									데일리폼
								</span>
								<a
									href="/product.html"
									className="text-sm leading-snug md:text-[15px]"
								>
									오가닉 코튼 토트백
								</a>
								<p className="text-[15px] font-bold md:text-base">29,000원</p>
								<p className="text-xs text-sub">★ 4.5 (127) · ♥ 98</p>
							</div>
						</li>
						<li className="flex flex-col gap-2.5">
							<div className="relative">
								<a
									href="/product.html"
									className="flex aspect-[4/5] items-center justify-center rounded-full bg-mint-50"
								>
									<img
										src="/images/serum.svg"
										alt="병풀 수분 앰플 50ml"
										className="w-[56%]"
									/>
								</a>
								<span className="pointer-events-none absolute left-1/2 top-4 -translate-x-1/2 font-mono text-[10px] tracking-[0.1em] text-sub md:top-5 md:text-[11px]">
									FOR YOU
								</span>
								<button
									type="button"
									aria-label="찜하기"
									aria-pressed="false"
									className="absolute bottom-1.5 right-0.5 flex size-11 items-center justify-center rounded-full border border-line bg-surface text-sub"
								>
									<svg
										className="size-5"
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
							</div>
							<div className="flex flex-col gap-1 px-1">
								<span className="self-start rounded-full bg-mint-100 px-2.5 py-0.5 text-[11px] text-primary">
									저자극
								</span>
								<span className="text-xs text-sub md:text-[13px]">
									그린로우
								</span>
								<a
									href="/product.html"
									className="text-sm leading-snug md:text-[15px]"
								>
									병풀 수분 앰플 50ml
								</a>
								<p className="text-[15px] font-bold md:text-base">
									<span className="text-sale">20%</span> 22,400원
								</p>
								<p className="text-xs text-sub">★ 4.8 (655) · ♥ 276</p>
							</div>
						</li>
						<li className="flex flex-col gap-2.5">
							<div className="relative">
								<a
									href="/product.html"
									className="flex aspect-[4/5] items-center justify-center rounded-full bg-mint-50"
								>
									<img
										src="/images/granola.svg"
										alt="저당 그래놀라 바 10입"
										className="w-[56%]"
									/>
								</a>
								<span className="pointer-events-none absolute left-1/2 top-4 -translate-x-1/2 font-mono text-[10px] tracking-[0.1em] text-sub md:top-5 md:text-[11px]">
									NEW
								</span>
								<button
									type="button"
									aria-label="찜하기"
									aria-pressed="false"
									className="absolute bottom-1.5 right-0.5 flex size-11 items-center justify-center rounded-full border border-line bg-surface text-sub"
								>
									<svg
										className="size-5"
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
							</div>
							<div className="flex flex-col gap-1 px-1">
								<span className="self-start rounded-full bg-mint-100 px-2.5 py-0.5 text-[11px] text-primary">
									저당
								</span>
								<span className="text-xs text-sub md:text-[13px]">
									모로우 키친
								</span>
								<a
									href="/product.html"
									className="text-sm leading-snug md:text-[15px]"
								>
									저당 그래놀라 바 10입
								</a>
								<p className="text-[15px] font-bold md:text-base">
									<span className="text-sale">12%</span> 13,200원
								</p>
								<p className="text-xs text-sub">★ 4.6 (204) · ♥ 87</p>
							</div>
						</li>
					</ul>
					<nav
						aria-label="페이지"
						className="flex justify-center gap-1.5 pt-3 md:pt-4"
					>
						<a
							href="#"
							aria-current="page"
							className="flex size-11 items-center justify-center rounded-full bg-primary text-sm text-white"
						>
							1
						</a>
						<a
							href="#"
							className="flex size-11 items-center justify-center rounded-full border border-line bg-surface text-sm"
						>
							2
						</a>
						<a
							href="#"
							className="flex size-11 items-center justify-center rounded-full border border-line bg-surface text-sm"
						>
							3
						</a>
						<a
							href="#"
							aria-label="다음 페이지"
							className="flex size-11 items-center justify-center rounded-full border border-line bg-surface text-sm"
						>
							<svg
								className="size-4"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="2"
								strokeLinecap="round"
								strokeLinejoin="round"
								aria-hidden="true"
							>
								<path d="M9 6l6 6-6 6" />
							</svg>
						</a>
					</nav>
				</section>
			</div>
		</>
	);
}

export default List;
