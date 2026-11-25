function RecommendPage() {
	return (
		<div className="relative">
			<div
				className="absolute inset-x-0 top-0 h-[360px] overflow-hidden bg-forest md:h-[440px]"
				aria-hidden="true"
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
				<div className="absolute inset-0 bg-gradient-to-b from-[rgb(12_30_20/0.28)] via-[rgb(12_30_20/0.05)] to-[rgb(12_30_20/0.12)]"></div>
			</div>
			{/* 모바일 상단 버튼 */}
			<div className="relative flex items-center justify-between px-5 pt-6 md:hidden">
				<a
					href="/"
					aria-label="뒤로"
					className="glass-btn flex size-11 items-center justify-center rounded-full"
				>
					<svg
						className="size-5"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="2"
						strokeLinecap="round"
						strokeLinejoin="round"
						aria-hidden="true"
					>
						<path d="M15 6l-6 6 6 6" />
					</svg>
				</a>
				<span className="font-mono text-[13px] tracking-[0.3em] text-white">
					YOUR SKIN PLAN
				</span>
				<a
					href="/cart.html"
					aria-label="장바구니"
					className="glass-btn flex size-11 items-center justify-center rounded-full"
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
						<path d="M5 8h14l-1 12H6z" />
						<path d="M9 8a3 3 0 0 1 6 0" />
					</svg>
				</a>
			</div>
			<div className="relative mx-auto max-w-[1200px] px-4 pt-3.5 md:px-6 md:pt-16">
				<section className="glass flex flex-col gap-3 rounded-[28px] p-5 md:max-w-[560px] md:p-7">
					<span className="hidden font-mono text-xs tracking-[0.3em] md:block">
						YOUR SKIN PLAN
					</span>
					<h1 className="text-glow text-[21px] font-bold leading-snug md:text-[28px]">
						수부지 · 민감 피부를 위한
						<br />
						추천 상품 12개
					</h1>
					<div className="flex flex-wrap items-center gap-1.5">
						<span className="rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-primary">
							수부지
						</span>
						<span className="glass-btn rounded-full px-3 py-1 text-xs">
							민감 · 진정
						</span>
						<span className="glass-btn rounded-full px-3 py-1 text-xs">
							보습
						</span>
						<a href="/profile.html" className="ml-auto text-xs underline">
							수정
						</a>
					</div>
				</section>
			</div>

			<div className="relative mt-7 rounded-t-[36px] bg-ivory md:mt-14">
				<div className="mx-auto flex max-w-[1200px] flex-col gap-5 px-5 pb-32 pt-3 md:gap-7 md:px-6 md:pb-20 md:pt-8">
					<div className="h-1 w-10 self-center rounded-full bg-[#D6D9D2] md:hidden"></div>
					<div
						role="tablist"
						aria-label="추천 분류"
						className="scroll-row flex gap-2 overflow-x-auto"
					>
						<button
							type="button"
							role="tab"
							aria-selected="true"
							className="h-10 shrink-0 rounded-full px-4 text-[13px] font-medium bg-primary text-white"
						>
							전체 추천
						</button>
						<button
							type="button"
							role="tab"
							aria-selected="false"
							className="h-10 shrink-0 rounded-full px-4 text-[13px] font-medium bg-mint-100 text-primary"
						>
							진정
						</button>
						<button
							type="button"
							role="tab"
							aria-selected="false"
							className="h-10 shrink-0 rounded-full px-4 text-[13px] font-medium bg-mint-100 text-primary"
						>
							보습
						</button>
						<button
							type="button"
							role="tab"
							aria-selected="false"
							className="h-10 shrink-0 rounded-full px-4 text-[13px] font-medium bg-mint-100 text-primary"
						>
							자외선 차단
						</button>
					</div>
					<div className="flex flex-col gap-8 md:gap-10">
						<ul className="grid grid-cols-2 gap-x-3 gap-y-4 md:grid-cols-4 md:gap-x-5 md:gap-y-7">
							<li className="flex flex-col gap-2">
								<a
									href="/product.html"
									className="relative flex aspect-[4/5] items-center justify-center rounded-full bg-mint-50"
								>
									<span className="absolute top-5 rounded-full bg-surface px-2.5 py-0.5 font-mono text-[10px] tracking-[0.08em] text-primary">
										MATCH 96%
									</span>
									<img
										src="/images/serum.svg"
										alt="시카 카밍 세럼 30ml"
										className="w-[56%]"
									/>
								</a>
								<div className="flex flex-col gap-1 px-1">
									<span className="text-xs text-sub">그린로우</span>
									<a
										href="/product.html"
										className="text-sm leading-snug md:text-[15px]"
									>
										시카 카밍 세럼 30ml
									</a>
									<span className="text-[11px] text-primary-mid md:text-xs">
										민감 피부 재구매율 높음
									</span>
									<div className="flex items-center justify-between">
										<p className="text-[15px] font-bold md:text-base">
											<span className="text-sale">25%</span> 18,600원
										</p>
										<button
											type="button"
											aria-label="시카 카밍 세럼 30ml 장바구니 담기"
											className="-mr-1.5 flex size-11 items-center justify-center"
										>
											<span className="flex size-[30px] items-center justify-center rounded-full border border-primary text-primary">
												<svg
													className="size-3.5"
													viewBox="0 0 24 24"
													fill="none"
													stroke="currentColor"
													strokeWidth="2.4"
													strokeLinecap="round"
													strokeLinejoin="round"
													aria-hidden="true"
												>
													<path d="M12 5v14M5 12h14" />
												</svg>
											</span>
										</button>
									</div>
								</div>
							</li>
							<li className="flex flex-col gap-2">
								<a
									href="/product.html"
									className="relative flex aspect-[4/5] items-center justify-center rounded-full bg-mint-50"
								>
									<span className="absolute top-5 rounded-full bg-surface px-2.5 py-0.5 font-mono text-[10px] tracking-[0.08em] text-primary">
										MATCH 93%
									</span>
									<img
										src="/images/cream.svg"
										alt="세라마이드 수분 크림"
										className="w-[56%]"
									/>
								</a>
								<div className="flex flex-col gap-1 px-1">
									<span className="text-xs text-sub">퓨어데이</span>
									<a
										href="/product.html"
										className="text-sm leading-snug md:text-[15px]"
									>
										세라마이드 수분 크림
									</a>
									<span className="text-[11px] text-primary-mid md:text-xs">
										수부지 리뷰 평점 4.8
									</span>
									<div className="flex items-center justify-between">
										<p className="text-[15px] font-bold md:text-base">
											<span className="text-sale">30%</span> 21,700원
										</p>
										<button
											type="button"
											aria-label="세라마이드 수분 크림 장바구니 담기"
											className="-mr-1.5 flex size-11 items-center justify-center"
										>
											<span className="flex size-[30px] items-center justify-center rounded-full border border-primary text-primary">
												<svg
													className="size-3.5"
													viewBox="0 0 24 24"
													fill="none"
													stroke="currentColor"
													strokeWidth="2.4"
													strokeLinecap="round"
													strokeLinejoin="round"
													aria-hidden="true"
												>
													<path d="M12 5v14M5 12h14" />
												</svg>
											</span>
										</button>
									</div>
								</div>
							</li>
							<li className="flex flex-col gap-2">
								<a
									href="/product.html"
									className="relative flex aspect-[4/5] items-center justify-center rounded-full bg-mint-50"
								>
									<span className="absolute top-5 rounded-full bg-surface px-2.5 py-0.5 font-mono text-[10px] tracking-[0.08em] text-primary">
										MATCH 90%
									</span>
									<img
										src="/images/tube.svg"
										alt="저자극 무기자차 선크림"
										className="w-[56%]"
									/>
								</a>
								<div className="flex flex-col gap-1 px-1">
									<span className="text-xs text-sub">선모로우</span>
									<a
										href="/product.html"
										className="text-sm leading-snug md:text-[15px]"
									>
										저자극 무기자차 선크림
									</a>
									<span className="text-[11px] text-primary-mid md:text-xs">
										백탁 적고 끈적임 없음
									</span>
									<div className="flex items-center justify-between">
										<p className="text-[15px] font-bold md:text-base">
											<span className="text-sale">15%</span> 16,100원
										</p>
										<button
											type="button"
											aria-label="저자극 무기자차 선크림 장바구니 담기"
											className="-mr-1.5 flex size-11 items-center justify-center"
										>
											<span className="flex size-[30px] items-center justify-center rounded-full border border-primary text-primary">
												<svg
													className="size-3.5"
													viewBox="0 0 24 24"
													fill="none"
													stroke="currentColor"
													strokeWidth="2.4"
													strokeLinecap="round"
													strokeLinejoin="round"
													aria-hidden="true"
												>
													<path d="M12 5v14M5 12h14" />
												</svg>
											</span>
										</button>
									</div>
								</div>
							</li>
							<li className="flex flex-col gap-2">
								<a
									href="/product.html"
									className="relative flex aspect-[4/5] items-center justify-center rounded-full bg-mint-50"
								>
									<span className="absolute top-5 rounded-full bg-surface px-2.5 py-0.5 font-mono text-[10px] tracking-[0.08em] text-primary">
										MATCH 88%
									</span>
									<img
										src="/images/serum.svg"
										alt="병풀 수분 앰플 50ml"
										className="w-[56%]"
									/>
								</a>
								<div className="flex flex-col gap-1 px-1">
									<span className="text-xs text-sub">그린로우</span>
									<a
										href="/product.html"
										className="text-sm leading-snug md:text-[15px]"
									>
										병풀 수분 앰플 50ml
									</a>
									<span className="text-[11px] text-primary-mid md:text-xs">
										진정 + 보습 동시 케어
									</span>
									<div className="flex items-center justify-between">
										<p className="text-[15px] font-bold md:text-base">
											<span className="text-sale">20%</span> 22,400원
										</p>
										<button
											type="button"
											aria-label="병풀 수분 앰플 50ml 장바구니 담기"
											className="-mr-1.5 flex size-11 items-center justify-center"
										>
											<span className="flex size-[30px] items-center justify-center rounded-full border border-primary text-primary">
												<svg
													className="size-3.5"
													viewBox="0 0 24 24"
													fill="none"
													stroke="currentColor"
													strokeWidth="2.4"
													strokeLinecap="round"
													strokeLinejoin="round"
													aria-hidden="true"
												>
													<path d="M12 5v14M5 12h14" />
												</svg>
											</span>
										</button>
									</div>
								</div>
							</li>
						</ul>
						<section className="flex flex-col gap-3.5 rounded-[28px] border border-line bg-surface p-5 md:p-7 lg:grid lg:grid-cols-[1fr_300px] lg:items-center lg:gap-x-6 lg:gap-y-5">
							<div className="flex items-center justify-between lg:flex-row lg:items-baseline lg:justify-start lg:gap-3">
								<h2 className="text-[17px] font-bold lg:text-xl">
									추천 아침 루틴
								</h2>
								<span className="font-mono text-xs text-sub">3 STEPS</span>
							</div>
							<ol className="flex flex-col lg:col-span-2 lg:grid lg:grid-cols-3 lg:gap-3">
								<li className="flex items-center gap-3 border-t border-line py-2.5 lg:rounded-2xl lg:border-t-0 lg:bg-mint-50 lg:px-4 lg:py-3.5">
									<span className="flex size-8 items-center justify-center rounded-full bg-mint-50 font-mono text-xs text-primary">
										01
									</span>
									<span className="flex flex-1 flex-col">
										<span className="text-xs text-sub">진정</span>
										<span className="text-sm">시카 카밍 세럼</span>
									</span>
									<strong className="text-sm">18,600원</strong>
								</li>
								<li className="flex items-center gap-3 border-t border-line py-2.5 lg:rounded-2xl lg:border-t-0 lg:bg-mint-50 lg:px-4 lg:py-3.5">
									<span className="flex size-8 items-center justify-center rounded-full bg-mint-50 font-mono text-xs text-primary">
										02
									</span>
									<span className="flex flex-1 flex-col">
										<span className="text-xs text-sub">보습</span>
										<span className="text-sm">세라마이드 수분 크림</span>
									</span>
									<strong className="text-sm">21,700원</strong>
								</li>
								<li className="flex items-center gap-3 border-t border-line py-2.5 lg:rounded-2xl lg:border-t-0 lg:bg-mint-50 lg:px-4 lg:py-3.5">
									<span className="flex size-8 items-center justify-center rounded-full bg-mint-50 font-mono text-xs text-primary">
										03
									</span>
									<span className="flex flex-1 flex-col">
										<span className="text-xs text-sub">자외선 차단</span>
										<span className="text-sm">저자극 무기자차 선크림</span>
									</span>
									<strong className="text-sm">16,100원</strong>
								</li>
							</ol>
							<a
								href="/cart.html"
								className="flex h-[52px] items-center justify-center rounded-full bg-primary text-[15px] font-bold text-white lg:col-start-2 lg:row-start-1"
							>
								루틴 전체 담기 · 56,400원
							</a>
						</section>
					</div>
				</div>
			</div>
		</div>
	);
}

export default RecommendPage;
