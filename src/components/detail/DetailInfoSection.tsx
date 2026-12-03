/**
 * DetailInfoSection 컴포넌트
 * 상품 상세 페이지의 정보 섹션을 렌더링합니다.
 */
function DetailInfoSection() {
	return (
		<section
			id="section-product"
			aria-labelledby="section-product-title"
			className="flex scroll-mt-[68px] md:scroll-mt-[142px] flex-col gap-5"
		>
			<h2
				id="section-product-title"
				className="text-[17px] font-bold md:text-lg"
			>
				상품 정보
			</h2>

			<div className="relative overflow-hidden rounded-[32px] bg-forest p-4 md:rounded-[36px] md:p-[clamp(20px,4vw,48px)]">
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
					<h3 className="text-glow text-xl font-bold leading-snug md:text-[22px]">
						이 상품이 모로우 클린 기준을 통과한 이유
					</h3>
					<ol className="flex list-decimal flex-col gap-2.5 pl-5 text-[15px] leading-relaxed">
						<li>병풀 추출물 중심의 단순한 성분 구성</li>
						<li>인공 향료 · 색소를 넣지 않은 무향 포뮬러</li>
						<li>민감 피부 대상 저자극 테스트 완료</li>
					</ol>
				</div>
			</div>

			{/* TODO: detail.description 연결 */}
			<div className="flex flex-col gap-3 rounded-3xl border border-line bg-surface p-5 md:p-7">
				<h3 className="text-[15px] font-bold">상품 설명</h3>
				<p className="leading-relaxed text-ink/90">
					병풀 추출물이 붉어진 피부를 진정시키고, 가벼운 제형이라 수부지
					피부에도 답답하지 않아요. 세안 후 토너 다음 단계에서 2~3방울을 덜어
					얼굴 전체에 펴 바른 뒤 가볍게 두드려 흡수시켜 주세요.
				</p>
			</div>

			{/* 상품 정보 고시 */}
			<div className="overflow-hidden rounded-3xl border border-line bg-surface">
				<h3 className="border-b border-line px-5 py-4 text-[15px] font-bold md:px-7">
					상품 정보 고시
				</h3>
				<dl className="grid grid-cols-[96px_1fr] text-sm md:grid-cols-[160px_1fr]">
					<dt className="border-b border-line bg-mint-50 px-5 py-3 text-sub md:px-7">
						브랜드
					</dt>
					<dd className="border-b border-line px-5 py-3">그린로우</dd>
					<dt className="border-b border-line bg-mint-50 px-5 py-3 text-sub md:px-7">
						분류
					</dt>
					<dd className="border-b border-line px-5 py-3">뷰티 › 세럼 · 앰플</dd>
					<dt className="border-b border-line bg-mint-50 px-5 py-3 text-sub md:px-7">
						용량
					</dt>
					<dd className="border-b border-line px-5 py-3">30ml / 50ml</dd>
					<dt className="border-b border-line bg-mint-50 px-5 py-3 text-sub md:px-7">
						클린 기준
					</dt>
					<dd className="border-b border-line px-5 py-3">저자극</dd>
					<dt className="border-b border-line bg-mint-50 px-5 py-3 text-sub md:px-7">
						사용 기한
					</dt>
					<dd className="border-b border-line px-5 py-3">
						제조일로부터 24개월, 개봉 후 12개월
					</dd>
					<dt className="bg-mint-50 px-5 py-3 text-sub md:px-7">제조국</dt>
					<dd className="px-5 py-3">대한민국</dd>
				</dl>
			</div>
		</section>
	);
}

export default DetailInfoSection;
