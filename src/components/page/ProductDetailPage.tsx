import { Link, useParams } from 'react-router';
import { useState } from 'react';
import DetailGallery from '@/components/detail/DetailGallery';
import DetailMobileHero from '@/components/detail/DetailMobileHero';
import { getProductDetail } from '@/utils/products.ts';
import DetailInfo from '@/components/detail/DetailInfo';
import { formatPrice, formatNumber } from '@/utils/price.ts';
import NotFoundPage from '@/components/error/NotFoundPage';

const tabs: Record<string, string> = {
	product: '상품 정보',
	review: '리뷰',
	shipping: '배송 / 교환',
};

const Detail = () => {
	const { id } = useParams(); // 항상 string | undefined
	const productId = Number(id);

	const detail = getProductDetail(productId);

	const [selectedImageIndex, setSelectedImageIndex] = useState(0);
	const [quantity, setQuantity] = useState(1);
	// 선택한 옵션은 id만 저장하고, 옵션 객체는 아래에서 찾아 쓴다 (원본은 detail.options 하나)
	const [selectedOptionId, setSelectedOptionId] = useState(detail?.options[0]?.id ?? '');

	const [selectedTab, setSelectedTab] = useState('product');

	const currentImage = detail?.images?.[selectedImageIndex] || null;

	// 다른 상품으로 이동해 id가 맞지 않으면 첫 번째 옵션으로 대체
	const selectedOption =
		detail?.options.find((option) => option.id === selectedOptionId) ?? detail?.options[0];
	const totalPrice = (selectedOption?.price ?? detail?.price ?? 0) * quantity;

	if (!detail) return <NotFoundPage />;

	return (
		<>
			{/* 모바일 상단: 민트 배경 위 상품 이미지 (768px 미만) */}
			<DetailMobileHero
				images={detail?.images}
				selectedImage={currentImage}
				selectedImageIndex={selectedImageIndex}
				onClickImg={(index) => setSelectedImageIndex(index)}
			/>
			<main className="relative -mt-9 mx-auto flex max-w-[1200px] flex-col gap-10 rounded-t-[36px] bg-ivory px-5 pb-36 pt-7 md:mt-0 md:gap-12 md:rounded-none md:px-6 md:pb-20">
				<span className="hidden text-[13px] text-sub md:block">
					홈 › 뷰티 › 세럼 · 앰플
				</span>

				<div className="flex flex-col gap-[clamp(24px,5vw,64px)] md:flex-row md:items-start">
					{/* 데스크톱 갤러리 */}
					<DetailGallery
						images={detail?.images}
						selectedImage={currentImage}
						onClickImg={(index) => setSelectedImageIndex(index)}
					/>
					{/* 상품 정보 (모바일·데스크톱 공통) */}
					<DetailInfo
						detail={detail}
						selectedOption={selectedOption}
						onSelectOption={setSelectedOptionId}
						quantity={quantity}
						onChangeQuantity={setQuantity}
						totalPrice={totalPrice}
					/>
				</div>

				{/* 상세 정보 영역: 스크롤 탭 (탭을 누르면 해당 섹션으로 이동, 스크롤 위치에 따라 탭 활성화) */}
				<div className="flex flex-col gap-10 md:gap-14">
					<div
						role="tablist"
						aria-label="상품 상세 정보"
						className="scroll-row sticky top-0 z-10 -mx-5 flex gap-1.5 overflow-x-auto border-b border-line bg-ivory/95 px-5 backdrop-blur-md md:top-[73px] md:mx-0 md:px-0"
					>
						{Object.entries(tabs).map(([key, label]) => (
							<button
								key={key}
								type="button"
								role="tab"
								aria-selected={key === selectedTab}
								onClick={() => setSelectedTab(key)}
								className={`h-[52px] shrink-0 px-5 text-[15px] ${
									key === selectedTab
										? 'font-bold shadow-[inset_0_-2px_0_var(--color-primary)]'
										: 'text-sub'
								}`}
							>
								{key === 'review'
									? `${label} ${formatNumber(detail?.reviewCount ?? 0) ?? null}`
									: label}
							</button>
						))}
					</div>

					{/* ───── 상품 정보 ───── */}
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
								피부에도 답답하지 않아요. 세안 후 토너 다음 단계에서 2~3방울을
								덜어 얼굴 전체에 펴 바른 뒤 가볍게 두드려 흡수시켜 주세요.
							</p>
						</div>

						{/* 상품 정보 고시 (dt: 항목 / dd: 내용) */}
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
								<dd className="border-b border-line px-5 py-3">
									뷰티 › 세럼 · 앰플
								</dd>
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
								<dt className="bg-mint-50 px-5 py-3 text-sub md:px-7">
									제조국
								</dt>
								<dd className="px-5 py-3">대한민국</dd>
							</dl>
						</div>
					</section>

					{/* ───── 리뷰 ───── */}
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
								리뷰 {formatNumber(detail?.reviewCount ?? 0)}
							</h2>
							<a href="#" className="text-[13px] text-sub">
								전체보기
							</a>
						</div>

						{/* 리뷰 요약 */}
						<div className="grid gap-5 rounded-3xl border border-line bg-surface p-5 md:grid-cols-[200px_1fr] md:gap-8 md:p-7">
							<div className="flex flex-col items-center justify-center gap-1.5 rounded-[20px] bg-mint-50 py-5">
								<strong className="text-4xl">4.8</strong>
								<span
									className="tracking-[0.2em] text-primary"
									aria-hidden="true"
								>
									★★★★★
								</span>
								<span className="label-hidden">5점 만점에 4.8점</span>
								<span className="text-[13px] text-sub">리뷰 1,204개</span>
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
									[리뷰 예시] 붉은기가 올라왔을 때 바르면 금방 가라앉아요.
									흡수가 빨라서 아침에도 부담 없어요.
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

					{/* ───── 배송 / 교환 ───── */}
					<section
						id="section-shipping"
						aria-labelledby="section-shipping-title"
						className="flex scroll-mt-[68px] md:scroll-mt-[142px] flex-col gap-5"
					>
						<h2
							id="section-shipping-title"
							className="text-[17px] font-bold md:text-lg"
						>
							배송 / 교환
						</h2>

						<div className="grid gap-3 md:grid-cols-2 md:gap-4">
							<div className="flex flex-col gap-4 rounded-3xl border border-line bg-surface p-5 md:p-7">
								<h3 className="flex items-center gap-2 text-[15px] font-bold">
									<span
										className="grid size-8 place-items-center rounded-full bg-mint-100 text-primary"
										aria-hidden="true"
									>
										<svg
											className="size-[18px]"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="1.8"
											strokeLinecap="round"
											strokeLinejoin="round"
										>
											<path d="M3 7h11v9H3z" />
											<path d="M14 10h4l3 3v3h-7" />
											<circle cx="7" cy="17.5" r="1.8" />
											<circle cx="17" cy="17.5" r="1.8" />
										</svg>
									</span>
									배송 안내
								</h3>
								<dl className="grid grid-cols-[72px_1fr] gap-x-3 gap-y-2.5 text-sm">
									<dt className="text-sub">배송비</dt>
									<dd>3,000원 (3만원 이상 무료배송)</dd>
									<dt className="text-sub">출고</dt>
									<dd>평일 오후 2시 전 주문 시 당일 출고</dd>
									<dt className="text-sub">도착</dt>
									<dd>출고 후 1~2일 (도서 · 산간 지역 2~3일 추가)</dd>
									<dt className="text-sub">포장</dt>
									<dd>종이 완충재 · 재생 박스 사용</dd>
								</dl>
							</div>

							<div className="flex flex-col gap-4 rounded-3xl border border-line bg-surface p-5 md:p-7">
								<h3 className="flex items-center gap-2 text-[15px] font-bold">
									<span
										className="grid size-8 place-items-center rounded-full bg-mint-100 text-primary"
										aria-hidden="true"
									>
										<svg
											className="size-[18px]"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="1.8"
											strokeLinecap="round"
											strokeLinejoin="round"
										>
											<path d="M4 9a8 8 0 0 1 14-3l2 2" />
											<path d="M20 4v4h-4" />
											<path d="M20 15a8 8 0 0 1-14 3l-2-2" />
											<path d="M4 20v-4h4" />
										</svg>
									</span>
									교환 · 반품 안내
								</h3>
								<ul className="flex list-disc flex-col gap-2 pl-5 text-sm leading-relaxed">
									<li>상품 수령 후 7일 이내 신청할 수 있어요.</li>
									<li>단순 변심 시 왕복 배송비 6,000원이 부과돼요.</li>
									<li>
										상품 불량 · 오배송은 배송비 없이 교환 · 환불해 드려요.
									</li>
									<li className="text-sale">
										개봉 후 사용한 화장품은 교환 · 반품이 어려워요.
									</li>
								</ul>
							</div>
						</div>

						<p className="text-[13px] text-sub">
							교환 · 반품 신청은 마이페이지 › 주문 내역에서 할 수 있어요.
						</p>
					</section>
				</div>
			</main>

			{/* 모바일 하단 구매 바 (768px 미만) */}
			<div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-2.5 rounded-t-[28px] bg-surface px-5 pb-[26px] pt-3.5 shadow-[0_-6px_20px_rgb(30_42_34/0.08)] md:hidden">
				<button
					type="button"
					aria-label="찜하기"
					aria-pressed="false"
					className="flex size-[52px] shrink-0 items-center justify-center rounded-full border border-line text-primary"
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
				<Link
					to="/cart"
					className="flex h-[52px] flex-1 items-center justify-center rounded-full border-[1.5px] border-primary text-[15px] font-bold text-primary"
				>
					장바구니
				</Link>
				<Link
					to="/cart"
					className="flex h-[52px] flex-[1.3] items-center justify-center rounded-full bg-primary text-[15px] font-bold text-white"
				>
					{formatPrice(totalPrice)} 구매
				</Link>
			</div>
		</>
	);
};

export default Detail;
