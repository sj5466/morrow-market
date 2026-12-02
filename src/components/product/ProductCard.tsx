import type { ReactNode } from 'react';
import type { Product } from '@/types/product';
import { formatPrice, getDiscountRate } from '@/utils/price';

interface ProductCardProps {
	product: Product;
	/** 이미지 오른쪽 아래에 넣을 버튼 (예: 찜 버튼). 없으면 비워 둔다 */
	action?: ReactNode;
	/** 별점 · 리뷰 수 · 좋아요 수 표시 여부 (상품 목록에서 사용) */
	showStats?: boolean;
}

/** 상품 하나를 그리는 카드. 목록 레이아웃(<ul>, 그리드, 가로 스크롤)은 부모가 정한다 */
function ProductCard({ product, action, showStats = false }: ProductCardProps) {
	const discountRate = getDiscountRate(product);
	const detailPath = `/products/${product.id}`;

	return (
		<article className="flex flex-col gap-2.5">
			<div className="relative">
				<a
					href={detailPath}
					className="flex aspect-[4/5] items-center justify-center rounded-full bg-mint-50"
				>
					<img src={product.img} alt={product.name} className="w-[56%]" />
				</a>
				{product.tag && (
					<span className="pointer-events-none absolute left-1/2 top-4 -translate-x-1/2 font-mono text-[10px] tracking-[0.1em] text-sub md:top-5 md:text-[11px]">
						{product.tag}
					</span>
				)}
				{action && (
					<div className="absolute bottom-1.5 right-0.5">{action}</div>
				)}
			</div>
			<div className="flex flex-col gap-1 px-1">
				<span className="self-start rounded-full bg-mint-100 px-2.5 py-0.5 text-[11px] text-primary">
					{product.cleanTag}
				</span>
				<span className="text-xs text-sub md:text-[13px]">{product.brand}</span>
				<a href={detailPath} className="text-sm leading-snug md:text-[15px]">
					{product.name}
				</a>
				<p className="text-[15px] font-bold md:text-base">
					{discountRate > 0 && (
						<>
							<span className="text-sale">{discountRate}%</span>{' '}
						</>
					)}
					{formatPrice(product.price)}
				</p>
				{showStats && (
					<p className="text-xs text-sub">
						★ {product.rating} ({product.reviewCount.toLocaleString('ko-KR')}) ·
						♥ {product.likeCount.toLocaleString('ko-KR')}
					</p>
				)}
			</div>
		</article>
	);
}

export default ProductCard;
