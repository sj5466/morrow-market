import { Outlet, useMatches } from 'react-router';
import MobileBottomNav from '../menu/MobileBottomNav';
import Header from '../header/Header';
import { cartItems } from '@/data/cart';

/** 라우트 설정의 handle에 붙일 수 있는 값 (router 파일 참고) */
type RouteHandle = {
	/** true면 모바일(768px 미만)에서 공통 헤더와 하단 탭을 숨긴다 */
	hideMobileChrome?: boolean;
};

export default function RootLayout() {
	// 지금은 화면이 하나라 App에서 계산해 내려 준다. 7주 차에 장바구니를 전역 상태로 옮긴다
	const cartCount = cartItems.length;

	// 지금 화면에 매칭된 라우트들(부모 → 자식) 중 하나라도 hideMobileChrome이면 숨김
	const matches = useMatches();
	const hideMobileChrome = matches.some(
		(match) => (match.handle as RouteHandle | undefined)?.hideMobileChrome,
	);

	return (
		<>
			<Header cartCount={cartCount} hideMobileHeader={hideMobileChrome} />
			<main>
				<Outlet /> {/* 자식 라우트가 여기에 렌더됨 (Vue의 router-view) */}
			</main>
			{!hideMobileChrome && (
				<MobileBottomNav currentPath={window.location.pathname} />
			)}
		</>
	);
}
