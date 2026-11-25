import CheckCircle from '@/components/common/CheckCircle';
import Icon from '@/components/common/Icon';
import type { CartItem } from '@/types/cart';
import type { Product } from '@/types/product';
import { formatPrice } from '@/utils/price';

interface CartItemCardProps {
	item: CartItem;
	product: Product;
}

/** 장바구니 상품 한 줄. 선택 · 수량 · 삭제 동작은 아직 연결하지 않았다 (5주 차) */
function CartItemCard({ item, product }: CartItemCardProps) {
	const detailPath = `/products/${product.id}`;

	return (
		<div className="flex items-start gap-3 rounded-[28px] border border-line bg-surface p-3.5 md:p-5">
			<button
				type="button"
				role="checkbox"
				aria-checked={item.checked}
				aria-label={`${product.name} 선택`}
				className="flex h-11 w-8 shrink-0 items-center justify-center"
			>
				<CheckCircle checked={item.checked} />
			</button>
			<a
				href={detailPath}
				className="flex h-[88px] w-[76px] shrink-0 items-center justify-center rounded-full bg-mint-50 md:h-[104px] md:w-[88px]"
			>
				<img src={product.img} alt="" className="h-[66px] w-14" />
			</a>
			<div className="flex min-w-0 flex-1 flex-col gap-1">
				<div className="flex justify-between gap-1.5">
					<a href={detailPath} className="text-sm leading-snug md:text-[15px]">
						{product.name}
					</a>
					<button
						type="button"
						aria-label={`${product.name} 삭제`}
						className="-mr-1.5 -mt-1.5 flex size-8 shrink-0 items-center justify-center rounded-full text-sub"
					>
						<Icon name="close" className="size-4" strokeWidth={2} />
					</button>
				</div>
				<span className="text-xs text-sub">{item.option}</span>
				<div className="mt-1 flex items-center justify-between">
					<div className="flex items-center rounded-full bg-mint-50">
						<button type="button" aria-label="수량 줄이기" className="flex size-9 items-center justify-center">
							<Icon name="minus" className="size-3.5" strokeWidth={2.2} />
						</button>
						<span className="w-6 text-center text-sm font-bold">{item.quantity}</span>
						<button type="button" aria-label="수량 늘리기" className="flex size-9 items-center justify-center">
							<Icon name="plus" className="size-3.5" strokeWidth={2.2} />
						</button>
					</div>
					<strong className="text-[15px] md:text-base">{formatPrice(product.price * item.quantity)}</strong>
				</div>
			</div>
		</div>
	);
}

export default CartItemCard;
