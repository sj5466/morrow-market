/**
 * Logo 컴포넌트
 * 사이트의 로고를 렌더링합니다.
 */
function Logo({ className }: { className?: string }) {
	return (
		<a href="/" className={className}>
			MORROW MARKET
		</a>
	);
}

export default Logo;
