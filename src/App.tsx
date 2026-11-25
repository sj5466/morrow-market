import Footer from '@/components/footer/Footer';
import Header from '@/components/header/Header';
import MobileBottomNav from '@/components/menu/MobileBottomNav';
import HomePage from '@/components/page/HomePage';
import { cartItems } from '@/data/cart';

function App() {
	// 지금은 화면이 하나라 App에서 계산해 내려 준다. 7주 차에 장바구니를 전역 상태로 옮긴다
	const cartCount = cartItems.length;

	return (
		<>
			<Header cartCount={cartCount} />
			<HomePage />
			<Footer />
			<MobileBottomNav currentPath={window.location.pathname} />
		</>
	);
}

export default App;
