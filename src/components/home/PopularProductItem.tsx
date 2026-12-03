import Icon from '@/components/common/Icon';
import type { Product } from '@/types/product';
import { formatPrice } from '@/utils/price';

interface PopularProductItemProps {
	product: Product;
	rank: number;
}

/**
 * PopularProductItem 컴포넌트
 * 인기 상품 항목을 렌더링합니다.
 */

function PopularProductItem({ product, rank }: PopularProductItemProps) {
	return (
		<a
			href={`/products/${product.id}`}
			className="flex items-center gap-3.5 rounded-3xl border border-line bg-surface py-3 pl-3 pr-4"
		>
			<span className="flex size-16 shrink-0 items-center justify-center rounded-[20px] bg-mint-50">
				<img src={product.img} alt="" className="h-[54px] w-[46px]" />
			</span>
			<span className="font-mono text-[15px] text-primary">
				{String(rank).padStart(2, '0')}
			</span>
			<span className="flex min-w-0 flex-1 flex-col gap-0.5">
				<span className="truncate text-sm">{product.name}</span>
				<strong className="text-sm">{formatPrice(product.price)}</strong>
			</span>
			<span className="text-sub">
				<Icon name="heart" />
			</span>
		</a>
	);
}

export default PopularProductItem;
