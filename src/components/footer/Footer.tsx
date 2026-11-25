function Footer() {
	return (
		<>
			{/* 데스크톱 푸터 */}
			<footer className="hidden border-t border-line md:block">
				<div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-3 px-6 pb-10 pt-7 text-[13px] text-sub">
					<span className="font-mono tracking-[0.24em] text-primary">
						MORROW MARKET
					</span>
					<span>
						포트폴리오용 가상 쇼핑몰입니다. 실제 결제가 이루어지지 않아요.
					</span>
				</div>
			</footer>
		</>
	);
}

export default Footer;
