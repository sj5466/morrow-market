import { useParams } from 'react-router';
import { useState } from 'react';
import DetailGallery from '@/components/detail/DetailGallery';
import DetailMobileHero from '@/components/detail/DetailMobileHero';
import { getProductDetail } from '@/utils/products.ts';
import ProductInfo from '@/components/detail/ProductInfo';
import NotFoundPage from '@/components/error/NotFoundPage';
import DetailTabs from '@/components/detail/DetailTabs';
import DetailInfoSection from '@/components/detail/DetailInfoSection';
import DetailReviewSection from '@/components/detail/DetailReviewSection';
import DeliveryReturnSection from '../detail/DeliveryReturnSection';
import MobilePurchaseBar from '../detail/MobilePurchaseBar';

const tabs: Record<string, string> = {
	product: '상품 정보',
	review: '리뷰',
	shipping: '배송 / 교환',
};

/**
 * ProductDetailPage 컴포넌트
 * 상품 상세 페이지를 렌더링합니다.
 */
const ProductDetailPage = () => {
	const { id } = useParams(); // 항상 string | undefined
	const productId = Number(id);

	const detail = getProductDetail(productId);

	const [selectedImageIndex, setSelectedImageIndex] = useState(0);
	const [quantity, setQuantity] = useState(1);
	const [selectedOptionId, setSelectedOptionId] = useState(
		detail?.options[0]?.id ?? '',
	);

	const [selectedTab, setSelectedTab] = useState('product');

	const currentImage = detail?.images?.[selectedImageIndex] || null;

	// 다른 상품으로 이동했을 때 대비
	const selectedOption =
		detail?.options.find((option) => option.id === selectedOptionId) ??
		detail?.options[0];
	const totalPrice = (selectedOption?.price ?? detail?.price ?? 0) * quantity;

	const showTabSelectPage = (key: string) => {
		switch (key) {
			case 'product':
				return <DetailInfoSection />;
			case 'review':
				return <DetailReviewSection reviewCount={detail?.reviewCount ?? 0} />;
			case 'shipping':
				return <DeliveryReturnSection />;
			default:
				return null;
		}
	};

	if (!detail) return <NotFoundPage />;

	return (
		<>
			{/* 모바일 상단 이미지 */}
			<DetailMobileHero
				images={detail?.images}
				selectedImage={currentImage}
				selectedImageIndex={selectedImageIndex}
				onClickImg={(index) => setSelectedImageIndex(index)}
			/>
			<main className="relative -mt-9 mx-auto flex max-w-[1200px] flex-col gap-10 rounded-t-[36px] bg-ivory px-5 pb-36 pt-7 md:mt-0 md:gap-12 md:rounded-none md:px-6 md:pb-20">
				<span className="hidden text-[13px] text-sub md:block">
					홈 › 뷰티 › 세럼 · 앰플
				</span>

				<div className="flex flex-col gap-[clamp(24px,5vw,64px)] md:flex-row md:items-start">
					{/* 데스크톱 갤러리 */}
					<DetailGallery
						images={detail?.images}
						selectedImage={currentImage}
						onClickImg={(index) => setSelectedImageIndex(index)}
					/>
					{/* 상품 정보 */}
					<ProductInfo
						detail={detail}
						selectedOption={selectedOption}
						onSelectOption={setSelectedOptionId}
						quantity={quantity}
						onChangeQuantity={setQuantity}
						totalPrice={totalPrice}
					/>
				</div>

				{/* 상세 탭 (스크롤 이동) */}
				<div className="flex flex-col gap-10 md:gap-14">
					<div
						role="tablist"
						aria-label="상품 상세 정보"
						className="scroll-row sticky top-0 z-10 -mx-5 flex gap-1.5 overflow-x-auto border-b border-line bg-ivory/95 px-5 backdrop-blur-md md:top-[73px] md:mx-0 md:px-0"
					>
						{/* 상세페이지 탭메뉴 */}
						{Object.entries(tabs).map(([key, label]) => (
							<DetailTabs
								key={key}
								tabKey={key}
								label={label}
								isSelected={selectedTab === key}
								onSelectedTab={setSelectedTab}
								detail={detail}
							/>
						))}
					</div>

					{showTabSelectPage(selectedTab)}
				</div>
			</main>

			{/* 모바일 하단 구매 바 */}
			<MobilePurchaseBar totalPrice={totalPrice} />
		</>
	);
};

export default ProductDetailPage;
