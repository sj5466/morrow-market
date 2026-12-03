import type { ProductDetail } from '@/types/product';
import { formatNumber } from '@/utils/price';
import PriceTag from '@/components/common/PriceTag';

/**
 * DetailSummary 컴포넌트
 * 상품 상세 페이지의 요약 정보를 렌더링합니다.
 */

const DetailSummary = ({
	detail,
	discountRate,
}: {
	detail: ProductDetail;
	discountRate: number;
}) => {
	return (
		<div className="flex flex-col gap-2.5">
			<div className="flex flex-wrap items-center justify-between gap-2 md:justify-start">
				<span className="text-[13px] text-sub md:text-sm">{detail.brand}</span>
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
			<PriceTag
				discountRate={discountRate}
				price={detail.price}
				originalPrice={detail.originalPrice}
			/>
		</div>
	);
};

export default DetailSummary;
