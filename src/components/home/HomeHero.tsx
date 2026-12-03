import Icon from '@/components/common/Icon';

/**
 * HomeHero 컴포넌트
 * 홈 페이지의 히어로 섹션을 렌더링합니다.
 */
function HomeHero() {
	return (
		<section className="relative order-1 overflow-hidden rounded-[32px] bg-forest shadow-[0_12px_30px_rgb(20_50_32/0.16)] md:flex md:min-h-[440px] md:items-end md:rounded-[36px] md:shadow-none">
			<picture>
				<source media="(min-width: 768px)" srcSet="/images/foliage-wide.jpg" />
				<img
					src="/images/foliage.jpg"
					alt=""
					className="absolute inset-0 size-full object-cover"
				/>
			</picture>
			<div className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/20 md:bg-gradient-to-r md:from-[rgb(12_30_20/0.3)] md:to-transparent" />

			<div className="relative flex w-full flex-wrap items-end justify-between gap-5 md:p-[clamp(20px,4vw,48px)]">
				{/* 데스크톱 배너 문구 */}
				<div className="hidden max-w-[560px] flex-[1_1_380px] flex-col gap-4 text-white md:flex">
					<span className="font-mono text-xs tracking-[0.3em]">
						CLEAN LIFESTYLE EDIT
					</span>
					<h1 className="text-glow text-[clamp(30px,4.2vw,48px)] font-bold leading-tight">
						깨끗한 기준으로 고른
						<br />
						오늘의 라이프스타일
					</h1>
					<p className="text-glow max-w-[440px] leading-relaxed">
						뷰티부터 생활, 식품, 패션까지. 모로우의 클린 기준을 통과한 상품만
						담았어요.
					</p>
					<div className="flex flex-wrap gap-2.5">
						<a
							href="/products"
							className="flex h-[52px] items-center rounded-full bg-white/95 px-[26px] text-[15px] font-bold text-primary"
						>
							전체 상품 보기
						</a>
						<a
							href="#criteria"
							className="glass-btn flex h-[52px] items-center rounded-full px-6 text-[15px]"
						>
							클린 기준 알아보기
						</a>
					</div>
				</div>

				{/* MY SKIN PLAN 유리 카드 */}
				<aside className="glass flex w-full flex-col gap-4 rounded-[32px] p-6 md:w-auto md:max-w-[340px] md:flex-[0_1_340px] md:rounded-[28px]">
					<div className="flex items-center gap-2">
						<span className="font-mono text-[11px] tracking-[0.24em]">
							MY SKIN PLAN
						</span>
						<span className="glass-btn rounded-full px-2.5 py-0.5 text-[11px]">
							수부지 · 민감
						</span>
					</div>
					<h2 className="text-glow text-[23px] font-bold leading-snug md:text-xl">
						회원님 피부에 맞는
						<br />
						진정 루틴을 골랐어요
					</h2>
					<div className="flex gap-2">
						<a
							href="/recommend"
							className="flex h-12 flex-1 items-center justify-center gap-1.5 rounded-full bg-white/95 text-sm font-bold text-primary"
						>
							맞춤 추천 보기
							<Icon name="next" className="size-4" strokeWidth={2} />
						</a>
						<a
							href="/profile/setup"
							className="glass-btn flex h-12 items-center rounded-full px-[18px] text-sm"
						>
							타입 변경
						</a>
					</div>
				</aside>
			</div>
		</section>
	);
}

export default HomeHero;
