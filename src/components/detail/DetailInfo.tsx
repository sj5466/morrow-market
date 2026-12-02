import OptionCard from './OptionCard';
import ProductDesktopActionsBar from '@/components/detail/ProductDesktopActionsBar';
import QuantityStepper from '@/components/common/QuantityStepper';
import type { ProductDetail, ProductOption } from '@/types/product';
import { formatNumber, formatPrice, getDiscountRate } from '@/utils/price';

type DetailInfoProps = {
	detail: ProductDetail;
	/** 지금 선택된 옵션 (옵션이 없는 상품이면 undefined) */
	selectedOption: ProductOption | undefined;
	onSelectOption: (id: string) => void;
	quantity: number;
	onChangeQuantity: (quantity: number) => void;
	totalPrice: number;
};

/** 상품 상세 오른쪽(모바일은 이미지 아래) 정보 영역: 요약 · 가격 · 추천 · 옵션 · 수량 · 구매 버튼 */
function DetailInfo({
	detail,
	selectedOption,
	onSelectOption,
	quantity,
	onChangeQuantity,
	totalPrice,
}: DetailInfoProps) {
	// 가격은 선택한 옵션 기준. 옵션이 없는 상품은 목록 가격 사용
	const price = selectedOption?.price ?? detail.price;
	const originalPrice = selectedOption?.originalPrice ?? detail.originalPrice;
	const discountRate = getDiscountRate({ price, originalPrice });

	return (
		<section aria-label="상품 정보" className="flex flex-1 flex-col gap-[22px]">
			<div className="flex flex-col gap-2.5">
				<div className="flex flex-wrap items-center justify-between gap-2 md:justify-start">
					<span className="text-[13px] text-sub md:text-sm">
						{detail.brand}
					</span>
					{/* MY SKIN MATCH 퍼센트 표시 -> 나중에 처리 */}
					<span className="rounded-full bg-primary px-2.5 py-1 font-mono text-[11px] tracking-[0.08em] text-white">
						MY SKIN MATCH 96%
					</span>
				</div>
				<h1 className="text-[22px] font-bold leading-tight md:text-[clamp(24px,2.6vw,32px)]">
					{detail.name}
				</h1>
				<p className="text-[13px] text-sub md:text-sm">
					★ {detail.rating} · 리뷰 {formatNumber(detail.reviewCount)}개
				</p>
				<div className="mt-1 flex items-baseline gap-2.5">
					{discountRate > 0 && (
						<strong className="text-[22px] text-sale md:text-[28px]">
							{discountRate}%
						</strong>
					)}
					<strong className="text-[22px] md:text-[28px]">
						{formatPrice(price)}
					</strong>
					{discountRate > 0 && (
						<span className="text-sm text-sub line-through md:text-[15px]">
							{formatPrice(originalPrice)}
						</span>
					)}
				</div>
			</div>

			{detail.recommendFor.length > 0 && (
				<div className="flex flex-col gap-2.5 rounded-3xl border border-line bg-surface p-4">
					<h2 className="text-sm font-bold">이런 피부에 추천해요</h2>
					<div className="flex flex-wrap gap-1.5">
						{detail.recommendFor.map((item) => (
							<span
								key={item}
								className="rounded-full bg-mint-100 px-3 py-1 text-xs text-primary"
							>
								{item}
							</span>
						))}
					</div>
					<p className="text-[13px] leading-relaxed text-sub">
						{detail.description}
					</p>
				</div>
			)}

			{detail.options.length > 0 && (
				<fieldset className="flex flex-col">
					<legend className="mb-2.5 text-[15px] font-bold">
						{detail.optionTitle}
					</legend>
					<div className="grid grid-cols-2 gap-2.5">
						{detail.options.map((option) => (
							<OptionCard
								key={option.id}
								option={option}
								selected={option.id === selectedOption?.id}
								onSelect={onSelectOption}
							/>
						))}
					</div>
				</fieldset>
			)}

			<div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-line bg-surface py-3 pl-5 pr-3">
				<span className="text-[15px] font-bold md:hidden">수량</span>
				<div className="md:order-first">
					<QuantityStepper value={quantity} onChange={onChangeQuantity} />
				</div>
				<p className="hidden text-sm text-sub md:block">
					총 상품 금액{' '}
					<strong className="ml-1.5 text-[22px] text-ink">
						{formatPrice(totalPrice)}
					</strong>
				</p>
			</div>

			{/* 데스크톱 구매 버튼 (모바일은 하단 고정 바) */}
			<ProductDesktopActionsBar />
			<p className="hidden text-[13px] text-sub md:block">
				3만원 이상 무료배송 · 오늘 14시 전 주문 시 내일 도착
			</p>
		</section>
	);
}

export default DetailInfo;
