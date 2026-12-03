import OptionCard from './OptionCard';
import ProductDesktopActionsBar from '@/components/detail/ProductDesktopActionsBar';
import QuantityStepper from '@/components/common/QuantityStepper';
import type { ProductDetail, ProductOption } from '@/types/product';
import { formatPrice, getDiscountRate } from '@/utils/price';
import DetailSummary from '@/components/detail/DetailSummary';

/**
 * ProductInfo 컴포넌트
 * 상품 상세 페이지의 정보 섹션을 렌더링합니다.
 */

type ProductInfoProps = {
	detail: ProductDetail;
	selectedOption: ProductOption | undefined;
	onSelectOption: (id: string) => void;
	quantity: number;
	onChangeQuantity: (quantity: number) => void;
	totalPrice: number;
};

function ProductInfo({
	detail,
	selectedOption,
	onSelectOption,
	quantity,
	onChangeQuantity,
	totalPrice,
}: ProductInfoProps) {
	// 옵션 없는 상품은 기본 가격 사용
	const price = selectedOption?.price ?? detail.price;
	const originalPrice = selectedOption?.originalPrice ?? detail.originalPrice;
	const discountRate = getDiscountRate({ price, originalPrice });

	return (
		<section aria-label="상품 정보" className="flex flex-1 flex-col gap-[22px]">
			<DetailSummary detail={detail} discountRate={discountRate} />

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

			{/* 데스크톱 구매 버튼 */}
			<ProductDesktopActionsBar />
			<p className="hidden text-[13px] text-sub md:block">
				3만원 이상 무료배송 · 오늘 14시 전 주문 시 내일 도착
			</p>
		</section>
	);
}

export default ProductInfo;
