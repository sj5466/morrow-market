/**
 * ProductDesktopActionsBar 컴포넌트
 * 데스크탑 화면에서 상품 상세 페이지의 액션 바를 렌더링합니다.
 */
function ProductDesktopActionsBar() {
	return (
		<div className="hidden gap-2.5 md:flex">
			<button
				type="button"
				aria-label="찜하기"
				aria-pressed="false"
				className="flex size-14 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-primary"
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
			<a
				href="/cart.html"
				className="flex h-14 flex-1 items-center justify-center rounded-full border-[1.5px] border-primary font-bold text-primary"
			>
				장바구니
			</a>
			<a
				href="/cart.html"
				className="flex h-14 flex-[1.3] items-center justify-center rounded-full bg-primary font-bold text-white"
			>
				바로 구매
			</a>
		</div>
	);
}

export default ProductDesktopActionsBar;
