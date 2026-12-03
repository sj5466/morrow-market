import { Outlet, useMatches } from 'react-router';
import MobileBottomNav from '../menu/MobileBottomNav';
import Header from '../header/Header';
import { cartItems } from '@/data/cart';

type RouteHandle = {
	hideMobileChrome?: boolean;
};

export default function RootLayout() {
	// TODO: 장바구니 전역 상태로 변경 (7주차)
	const cartCount = cartItems.length;

	// router handle에 hideMobileChrome 있으면 모바일 헤더, 하단탭 숨김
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
