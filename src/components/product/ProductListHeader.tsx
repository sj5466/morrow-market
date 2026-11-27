function ProductListHeader() {
	return (
		<div className="hidden flex-col gap-1.5 md:flex">
			<span className="text-[13px] text-sub">홈 › 전체 상품</span>
			<h1 className="text-3xl font-bold">전체 상품</h1>
			<p className="text-sm text-sub">
				모로우의 클린 기준을 통과한 모든 상품이에요.
			</p>
		</div>
	);
}

export default ProductListHeader;
