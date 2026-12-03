/**
 * DeliveryReturnSection 컴포넌트
 * 배송 및 교환/반품 안내 섹션을 렌더링합니다.
 */
function DeliveryReturnSection() {
	return (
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
						<li>상품 불량 · 오배송은 배송비 없이 교환 · 환불해 드려요.</li>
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
	);
}

export default DeliveryReturnSection;
