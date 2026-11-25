function ProfileSetupPage() {
	return (
		<div className="relative">
			<div
				className="absolute inset-x-0 top-0 h-[340px] overflow-hidden bg-forest md:h-[360px]"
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
			<div className="relative flex items-center justify-between px-4 pt-5 md:hidden">
				<a
					href="/"
					aria-label="뒤로"
					className="glass-btn flex size-11 items-center justify-center rounded-full"
				>
					<svg
						className="size-[22px]"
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
				<a
					href="/recommend.html"
					className="glass-btn flex h-10 items-center rounded-full px-4 text-[13px]"
				>
					건너뛰기
				</a>
			</div>
			<div className="relative mx-auto max-w-[640px] px-4 pt-4 md:px-6 md:pt-14">
				<section className="glass flex flex-col gap-3 rounded-[28px] px-5 pb-6 pt-[22px] text-center">
					<div className="flex items-center justify-center gap-2.5">
						<span className="font-mono text-xs tracking-[0.34em]">
							MY SKIN &amp; LIFE PLAN
						</span>
						<span className="glass-btn rounded-full px-2.5 py-0.5 font-mono text-[11px]">
							55%
						</span>
					</div>
					<h1 className="text-glow mt-1 text-[22px] font-bold leading-snug">
						나에게 꼭 맞는 추천을 위해
						<br />
						조금만 알려주세요
					</h1>
					<div
						className="mx-2 mt-1 h-1 rounded-full bg-white/25"
						role="progressbar"
						aria-valuenow={55}
						aria-valuemin={0}
						aria-valuemax={100}
						aria-label="설정 진행률"
					>
						<div className="h-1 w-[55%] rounded-full bg-white"></div>
					</div>
				</section>
			</div>

			<div className="relative mt-12 rounded-t-[32px] bg-ivory md:mt-14">
				<div className="mx-auto flex max-w-[640px] flex-col gap-3.5 px-4 pb-40 pt-3 md:px-6 md:pb-20">
					<div className="h-1 w-10 self-center rounded-full bg-[#D6D9D2] md:hidden"></div>
					<div
						role="tablist"
						aria-label="설정 분류"
						className="flex justify-center gap-1.5"
					>
						<button
							type="button"
							role="tab"
							id="tab-skin"
							aria-controls="panel-skin"
							aria-selected="true"
							className="h-[38px] rounded-full px-[18px] text-[13px] font-medium bg-ink text-white"
						>
							피부
						</button>
						<button
							type="button"
							role="tab"
							id="tab-life"
							aria-controls="panel-life"
							aria-selected="false"
							className="h-[38px] rounded-full px-[18px] text-[13px] font-medium bg-[#E3E5DF] text-[#3F4740]"
						>
							라이프스타일
						</button>
						<button
							type="button"
							role="tab"
							id="tab-fashion"
							aria-controls="panel-fashion"
							aria-selected="false"
							className="h-[38px] rounded-full px-[18px] text-[13px] font-medium bg-[#E3E5DF] text-[#3F4740]"
						>
							패션
						</button>
					</div>

					{/* 탭 패널: 피부 (React에서는 선택된 탭만 렌더링) */}
					<div
						role="tabpanel"
						id="panel-skin"
						aria-labelledby="tab-skin"
						className="flex flex-col gap-3.5"
					>
						<div className="flex flex-col gap-0.5 rounded-[18px] bg-mint-100 px-4 py-3.5">
							<strong className="text-[15px] text-primary">
								피부 정보로 화장품을 골라 드려요
							</strong>
							<span className="text-xs text-[#4A5A4E]">
								자극 민감도가 높으면 저자극 상품을 먼저 보여 드려요
							</span>
						</div>
						<fieldset className="flex flex-col gap-3 rounded-[20px] border border-line bg-surface p-4">
							<legend className="label-hidden">피부 타입</legend>
							<div
								aria-hidden="true"
								className="flex items-baseline justify-between"
							>
								<strong className="text-[15px]">피부 타입</strong>
								<span className="text-xs text-sub">하나만 선택</span>
							</div>
							<div className="flex flex-wrap gap-2">
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-line bg-surface"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-check-off text-transparent">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									건성
								</button>
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-line bg-surface"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-check-off text-transparent">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									지성
								</button>
								<button
									type="button"
									aria-pressed="true"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-primary bg-[#F1F6EF] text-primary"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-primary bg-primary text-white">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									수부지
								</button>
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-line bg-surface"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-check-off text-transparent">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									중성
								</button>
							</div>
						</fieldset>
						<fieldset className="flex flex-col gap-3 rounded-[20px] border border-line bg-surface p-4">
							<legend className="label-hidden">피부 고민</legend>
							<div
								aria-hidden="true"
								className="flex items-baseline justify-between"
							>
								<strong className="text-[15px]">피부 고민</strong>
								<span className="text-xs text-sub">여러 개 선택</span>
							</div>
							<div className="flex flex-wrap gap-2">
								<button
									type="button"
									aria-pressed="true"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-primary bg-[#F1F6EF] text-primary"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-primary bg-primary text-white">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									민감 · 진정
								</button>
								<button
									type="button"
									aria-pressed="true"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-primary bg-[#F1F6EF] text-primary"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-primary bg-primary text-white">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									보습
								</button>
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-line bg-surface"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-check-off text-transparent">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									트러블
								</button>
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-line bg-surface"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-check-off text-transparent">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									모공
								</button>
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-line bg-surface"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-check-off text-transparent">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									미백 · 톤업
								</button>
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-line bg-surface"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-check-off text-transparent">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									주름 · 탄력
								</button>
							</div>
						</fieldset>
						<fieldset className="flex flex-col gap-3 rounded-[20px] border border-line bg-surface p-4">
							<legend className="label-hidden">자극 민감도</legend>
							<div
								aria-hidden="true"
								className="flex items-baseline justify-between"
							>
								<strong className="text-[15px]">자극 민감도</strong>
								<span className="text-xs text-sub">하나만 선택</span>
							</div>
							<div className="flex flex-wrap gap-2">
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-line bg-surface"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-check-off text-transparent">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									낮음
								</button>
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-line bg-surface"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-check-off text-transparent">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									보통
								</button>
								<button
									type="button"
									aria-pressed="true"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-primary bg-[#F1F6EF] text-primary"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-primary bg-primary text-white">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									높음
								</button>
							</div>
						</fieldset>
					</div>
					{/* 탭 패널: 라이프스타일 (React에서는 선택된 탭만 렌더링) */}
					<div
						role="tabpanel"
						id="panel-life"
						aria-labelledby="tab-life"
						className="flex flex-col gap-3.5"
						hidden
					>
						<div className="flex flex-col gap-0.5 rounded-[18px] bg-mint-100 px-4 py-3.5">
							<strong className="text-[15px] text-primary">
								생활에 맞는 식품 · 생활용품도 추천해요
							</strong>
							<span className="text-xs text-[#4A5A4E]">
								식단과 생활 환경에 맞춰 추천 범위를 넓혀요
							</span>
						</div>
						<fieldset className="flex flex-col gap-3 rounded-[20px] border border-line bg-surface p-4">
							<legend className="label-hidden">식단 선호</legend>
							<div
								aria-hidden="true"
								className="flex items-baseline justify-between"
							>
								<strong className="text-[15px]">식단 선호</strong>
								<span className="text-xs text-sub">여러 개 선택</span>
							</div>
							<div className="flex flex-wrap gap-2">
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-line bg-surface"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-check-off text-transparent">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									비건
								</button>
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-line bg-surface"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-check-off text-transparent">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									저당
								</button>
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-line bg-surface"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-check-off text-transparent">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									고단백
								</button>
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-line bg-surface"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-check-off text-transparent">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									글루텐 프리
								</button>
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-line bg-surface"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-check-off text-transparent">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									유기농
								</button>
							</div>
						</fieldset>
						<fieldset className="flex flex-col gap-3 rounded-[20px] border border-line bg-surface p-4">
							<legend className="label-hidden">생활 환경</legend>
							<div
								aria-hidden="true"
								className="flex items-baseline justify-between"
							>
								<strong className="text-[15px]">생활 환경</strong>
								<span className="text-xs text-sub">여러 개 선택</span>
							</div>
							<div className="flex flex-wrap gap-2">
								<button
									type="button"
									aria-pressed="true"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-primary bg-[#F1F6EF] text-primary"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-primary bg-primary text-white">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									1인 가구
								</button>
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-line bg-surface"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-check-off text-transparent">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									반려동물과 함께
								</button>
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-line bg-surface"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-check-off text-transparent">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									아이와 함께
								</button>
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-line bg-surface"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-check-off text-transparent">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									재택근무
								</button>
							</div>
						</fieldset>
						<fieldset className="flex flex-col gap-3 rounded-[20px] border border-line bg-surface p-4">
							<legend className="label-hidden">선호하는 향</legend>
							<div
								aria-hidden="true"
								className="flex items-baseline justify-between"
							>
								<strong className="text-[15px]">선호하는 향</strong>
								<span className="text-xs text-sub">하나만 선택</span>
							</div>
							<div className="flex flex-wrap gap-2">
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-line bg-surface"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-check-off text-transparent">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									무향
								</button>
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-line bg-surface"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-check-off text-transparent">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									우디
								</button>
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-line bg-surface"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-check-off text-transparent">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									플로럴
								</button>
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-line bg-surface"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-check-off text-transparent">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									시트러스
								</button>
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-line bg-surface"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-check-off text-transparent">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									허브
								</button>
							</div>
						</fieldset>
						<fieldset className="flex flex-col gap-3 rounded-[20px] border border-line bg-surface p-4">
							<legend className="label-hidden">관심 카테고리</legend>
							<div
								aria-hidden="true"
								className="flex items-baseline justify-between"
							>
								<strong className="text-[15px]">관심 카테고리</strong>
								<span className="text-xs text-sub">여러 개 선택</span>
							</div>
							<div className="flex flex-wrap gap-2">
								<button
									type="button"
									aria-pressed="true"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-primary bg-[#F1F6EF] text-primary"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-primary bg-primary text-white">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									뷰티
								</button>
								<button
									type="button"
									aria-pressed="true"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-primary bg-[#F1F6EF] text-primary"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-primary bg-primary text-white">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									식품
								</button>
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-line bg-surface"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-check-off text-transparent">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									생활용품
								</button>
								<button
									type="button"
									aria-pressed="true"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-primary bg-[#F1F6EF] text-primary"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-primary bg-primary text-white">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									패션
								</button>
							</div>
						</fieldset>
					</div>
					{/* 탭 패널: 패션 (React에서는 선택된 탭만 렌더링) */}
					<div
						role="tabpanel"
						id="panel-fashion"
						aria-labelledby="tab-fashion"
						className="flex flex-col gap-3.5"
						hidden
					>
						<div className="flex flex-col gap-0.5 rounded-[18px] bg-mint-100 px-4 py-3.5">
							<strong className="text-[15px] text-primary">
								내 스타일과 사이즈에 맞는 옷을 골라 드려요
							</strong>
							<span className="text-xs text-[#4A5A4E]">
								사이즈를 알려 주시면 맞지 않는 상품은 뒤로 보내요
							</span>
						</div>
						<fieldset className="flex flex-col gap-3 rounded-[20px] border border-line bg-surface p-4">
							<legend className="label-hidden">선호 스타일</legend>
							<div
								aria-hidden="true"
								className="flex items-baseline justify-between"
							>
								<strong className="text-[15px]">선호 스타일</strong>
								<span className="text-xs text-sub">여러 개 선택</span>
							</div>
							<div className="flex flex-wrap gap-2">
								<button
									type="button"
									aria-pressed="true"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-primary bg-[#F1F6EF] text-primary"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-primary bg-primary text-white">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									미니멀
								</button>
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-line bg-surface"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-check-off text-transparent">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									캐주얼
								</button>
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-line bg-surface"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-check-off text-transparent">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									클래식
								</button>
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-line bg-surface"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-check-off text-transparent">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									스트릿
								</button>
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-line bg-surface"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-check-off text-transparent">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									스포티
								</button>
							</div>
						</fieldset>
						<fieldset className="flex flex-col gap-3 rounded-[20px] border border-line bg-surface p-4">
							<legend className="label-hidden">평소 상의 사이즈</legend>
							<div
								aria-hidden="true"
								className="flex items-baseline justify-between"
							>
								<strong className="text-[15px]">평소 상의 사이즈</strong>
								<span className="text-xs text-sub">하나만 선택</span>
							</div>
							<div className="flex flex-wrap gap-2">
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-line bg-surface"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-check-off text-transparent">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									XS
								</button>
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-line bg-surface"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-check-off text-transparent">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									S
								</button>
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-line bg-surface"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-check-off text-transparent">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									M
								</button>
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-line bg-surface"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-check-off text-transparent">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									L
								</button>
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-line bg-surface"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-check-off text-transparent">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									XL
								</button>
							</div>
						</fieldset>
						<fieldset className="flex flex-col gap-3 rounded-[20px] border border-line bg-surface p-4">
							<legend className="label-hidden">자주 입는 컬러</legend>
							<div
								aria-hidden="true"
								className="flex items-baseline justify-between"
							>
								<strong className="text-[15px]">자주 입는 컬러</strong>
								<span className="text-xs text-sub">여러 개 선택</span>
							</div>
							<div className="flex flex-wrap gap-2">
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-line bg-surface"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-check-off text-transparent">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									뉴트럴 베이지
								</button>
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-line bg-surface"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-check-off text-transparent">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									어스 그린
								</button>
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-line bg-surface"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-check-off text-transparent">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									블랙 · 화이트
								</button>
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-line bg-surface"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-check-off text-transparent">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									파스텔
								</button>
							</div>
						</fieldset>
						<fieldset className="flex flex-col gap-3 rounded-[20px] border border-line bg-surface p-4">
							<legend className="label-hidden">선호 소재</legend>
							<div
								aria-hidden="true"
								className="flex items-baseline justify-between"
							>
								<strong className="text-[15px]">선호 소재</strong>
								<span className="text-xs text-sub">여러 개 선택</span>
							</div>
							<div className="flex flex-wrap gap-2">
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-line bg-surface"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-check-off text-transparent">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									오가닉 코튼
								</button>
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-line bg-surface"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-check-off text-transparent">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									린넨
								</button>
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-line bg-surface"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-check-off text-transparent">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									니트
								</button>
								<button
									type="button"
									aria-pressed="false"
									className="flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13px] border-line bg-surface"
								>
									<span className="flex size-4 items-center justify-center rounded-[5px] border-[1.5px] border-check-off text-transparent">
										<svg
											className="size-2.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="4"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<path d="M5 12l5 5 9-10" />
										</svg>
									</span>
									비건 레더
								</button>
							</div>
						</fieldset>
					</div>
					{/* CTA: 모바일은 하단 고정, 데스크톱은 본문 안 */}
					<div className="fixed inset-x-0 bottom-0 z-30 flex flex-col gap-2 bg-ivory px-4 pb-6 pt-3 md:static md:mt-4 md:bg-transparent md:p-0">
						<p className="text-center text-xs text-sub">
							설정은 마이페이지에서 언제든 바꿀 수 있어요
						</p>
						<button
							type="button"
							className="h-14 rounded-full bg-primary font-bold text-white"
						>
							다음 · 라이프스타일
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}

export default ProfileSetupPage;
