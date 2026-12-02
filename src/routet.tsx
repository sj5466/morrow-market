import { createBrowserRouter } from 'react-router';
import HomePage from '@/components/page/HomePage';
import RootLayout from '@/components/page/RootLayout';
import ProductListPage from '@/components/page/ProductListPage';
import ProductDetailPage from '@/components/page/ProductDetailPage';
import CartPage from '@/components/page/CartPage';
import RecommendPage from '@/components/page/RecommendPage';
import ProfileSetupPage from '@/components/page/ProfileSetupPage';
import NotFoundPage from '@/components/error/NotFoundPage';
import ErrorPage from '@/components/error/ErrorPage';

export const router = createBrowserRouter([
	{
		path: '/',
		element: <RootLayout />,
		errorElement: <ErrorPage />,
		children: [
			{ index: true, element: <HomePage /> },
			{ path: 'products', element: <ProductListPage /> },
			{
				path: 'products/:id',
				element: <ProductDetailPage />,
				// 모바일에서 공통 헤더 · 하단 탭 대신 페이지 자체 상단(뒤로 버튼)과 하단 구매 바를 쓴다
				handle: { hideMobileChrome: true },
			},
			{ path: 'cart', element: <CartPage /> },
			{ path: 'mypage', element: <ProfileSetupPage /> },
			{ path: 'wishlist', element: <RecommendPage /> },
			{ path: '*', element: <NotFoundPage /> },
		],
	},
]);
