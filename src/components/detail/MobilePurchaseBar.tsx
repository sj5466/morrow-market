import { Link } from 'react-router';
import { formatPrice } from '@/utils/price.ts';

/**
 * MobilePurchaseBar 컴포넌트
 * 모바일 하단 구매 바를 렌더링합니다.
 */
function MobilePurchaseBar({ totalPrice }: { totalPrice: number }) {
	return (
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
	);
}

export default MobilePurchaseBar;
