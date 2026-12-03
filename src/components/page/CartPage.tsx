import CartItemCard from '@/components/cart/CartItemCard';
import CheckCircle from '@/components/common/CheckCircle';
import { cartItems } from '@/data/cart';
import { calcCartSummary, type CartLine } from '@/utils/cart';
import { formatPrice } from '@/utils/price';
import { getProduct } from '@/utils/products';

/**
 * CartPage 컴포넌트
 * 장바구니 페이지를 렌더링합니다.
 */
function CartPage() {
	// 장바구니 항목 + 상품 정보 (못 찾은 상품은 제외)
	const lines: CartLine[] = cartItems.flatMap((item) => {
		const product = getProduct(item.productId);
		return product ? [{ item, product }] : [];
	});

	const summary = calcCartSummary(lines);
	const isAllChecked =
		lines.length > 0 && summary.selectedCount === lines.length;

	const summaryRows = [
		{
			label: '상품 금액',
			value: formatPrice(summary.listTotal),
			isDiscount: false,
		},
		{
			label: '상품 할인',
			value:
				summary.discount > 0
					? `−${formatPrice(summary.discount)}`
					: formatPrice(0),
			isDiscount: summary.discount > 0,
		},
		{
			label: '배송비',
			value:
				summary.shippingFee === 0 ? '무료' : formatPrice(summary.shippingFee),
			isDiscount: false,
		},
	];

	return (
		<main className="mx-auto max-w-[1200px] px-5 pb-36 md:px-6 md:pb-20 md:pt-8">
			<h1 className="mb-6 hidden text-3xl font-bold md:block">
				장바구니{' '}
				<span className="font-mono text-xl text-primary-mid">
					{lines.length}
				</span>
			</h1>
			<div className="flex flex-col gap-3 md:grid md:grid-cols-[1fr_360px] md:items-start md:gap-8">
				<section aria-label="담은 상품" className="flex flex-col gap-3">
					<div className="flex items-center justify-between">
						<button
							type="button"
							role="checkbox"
							aria-checked={isAllChecked}
							className="flex h-11 items-center gap-2.5 text-sm"
						>
							<CheckCircle checked={isAllChecked} />
							전체 선택 ({summary.selectedCount}/{lines.length})
						</button>
						<button type="button" className="h-11 text-[13px] text-sub">
							선택 삭제
						</button>
					</div>
					<ul className="flex flex-col gap-2.5">
						{lines.map(({ item, product }) => (
							<li key={item.id}>
								<CartItemCard item={item} product={product} />
							</li>
						))}
					</ul>
				</section>

				<aside className="flex flex-col gap-3 md:sticky md:top-24">
					<section
						aria-label="결제 금액"
						className="flex flex-col gap-2.5 rounded-[28px] border border-line bg-surface p-5 text-sm"
					>
						<h2 className="mb-1 hidden text-[17px] font-bold md:block">
							결제 예정 금액
						</h2>
						{summaryRows.map((row) => (
							<p key={row.label} className="flex justify-between">
								<span className="text-sub">{row.label}</span>
								<span className={row.isDiscount ? 'text-sale' : undefined}>
									{row.value}
								</span>
							</p>
						))}
						{summary.selectedCount > 0 && (
							<span className="self-start rounded-full bg-mint-50 px-3 py-1.5 text-xs text-primary-mid">
								{summary.remainingForFreeShipping === 0
									? '무료배송 조건을 채웠어요'
									: `${formatPrice(summary.remainingForFreeShipping)} 더 담으면 무료배송`}
							</span>
						)}
						<hr className="my-1 border-line" />
						<p className="flex items-baseline justify-between">
							<strong>결제 예정 금액</strong>
							<strong className="text-xl">
								{formatPrice(summary.payTotal)}
							</strong>
						</p>
					</section>
					{/* 주문 버튼: 모바일은 하단 고정, 데스크톱은 요약 카드 아래 */}
					<div className="fixed inset-x-0 bottom-0 z-30 bg-ivory px-5 pb-[26px] pt-3.5 md:static md:bg-transparent md:p-0">
						<a
							href="/checkout"
							className="flex h-14 items-center justify-center rounded-full bg-primary font-bold text-white"
						>
							{formatPrice(summary.payTotal)} 주문하기
						</a>
					</div>
				</aside>
			</div>
		</main>
	);
}

export default CartPage;
