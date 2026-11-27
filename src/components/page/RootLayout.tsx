import { Outlet } from 'react-router';
import MobileBottomNav from '../menu/MobileBottomNav';
import Header from '../header/Header';
import { cartItems } from '@/data/cart';

export default function RootLayout() {
	// 지금은 화면이 하나라 App에서 계산해 내려 준다. 7주 차에 장바구니를 전역 상태로 옮긴다
	const cartCount = cartItems.length;
	return (
		<>
			<Header cartCount={cartCount} />
			<main>
				<Outlet /> {/* 자식 라우트가 여기에 렌더됨 (Vue의 router-view) */}
			</main>
			<MobileBottomNav currentPath={window.location.pathname} />
		</>
	);
}
