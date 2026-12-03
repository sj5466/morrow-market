import BannerCard from '@/components/home/BannerCard';
import CategoryCard from '@/components/home/CategoryCard';
import HomeHero from '@/components/home/HomeHero';
import PopularProductItem from '@/components/home/PopularProductItem';
import ProductCard from '@/components/product/ProductCard';
import {
	banners,
	categories,
	homePopularIds,
	homeRecommendIds,
} from '@/data/home';
import { pickProducts } from '@/utils/products';

/**
 * HomePage 컴포넌트
 * 홈 페이지를 렌더링합니다.
 */

const recommendedProducts = pickProducts(homeRecommendIds);
const popularProducts = pickProducts(homePopularIds);

function HomePage() {
	return (
		<main className="mx-auto flex max-w-[1200px] flex-col gap-7 px-5 pb-32 pt-1 md:gap-14 md:px-6 md:pb-20 md:pt-6">
			<HomeHero />

			{/* 카테고리 + 클린 기준 */}
			<section id="criteria" className="order-2 flex flex-col gap-5">
				<div className="hidden flex-col gap-1.5 md:flex">
					<span className="font-mono text-xs tracking-[0.24em] text-primary-mid">
						MORROW CLEAN STANDARD
					</span>
					<h2 className="text-[26px] font-bold">
						모든 카테고리에 같은 기준을 적용해요
					</h2>
				</div>
				<h2 className="label-hidden md:hidden">카테고리</h2>
				<ul className="grid grid-cols-4 gap-2.5 md:grid-cols-2 md:gap-4 lg:grid-cols-4">
					{categories.map((category) => (
						<li key={category.id}>
							<CategoryCard category={category} />
						</li>
					))}
				</ul>
			</section>

			{/* 기획전 배너: 모바일은 카테고리 바로 아래, 데스크톱은 맨 아래 */}
			<section className="order-3 md:order-5">
				{banners.map((banner) => (
					<BannerCard key={banner.id} banner={banner} />
				))}
			</section>

			{/* 추천 상품: 모바일은 가로 스크롤, 데스크톱은 그리드 */}
			<section className="order-4 flex flex-col gap-3.5 md:order-3 md:gap-5">
				<div className="flex items-baseline justify-between">
					<h2 className="text-lg font-bold md:text-[26px]">
						<span className="md:hidden">추천 상품</span>
						<span className="hidden md:inline">회원님을 위한 추천</span>
					</h2>
					<a href="/recommend" className="text-[13px] text-sub md:text-sm">
						전체보기<span className="hidden md:inline"> →</span>
					</a>
				</div>
				<ul className="scroll-row -mr-5 flex gap-3 overflow-x-auto pr-5 md:mr-0 md:grid md:grid-cols-3 md:gap-x-5 md:gap-y-7 md:overflow-visible md:pr-0 lg:grid-cols-4">
					{recommendedProducts.map((product) => (
						<li key={product.id} className="w-[150px] shrink-0 md:w-auto">
							<ProductCard product={product} />
						</li>
					))}
				</ul>
			</section>

			{/* 인기 상품 */}
			<section className="order-5 flex flex-col gap-3 md:order-4">
				<h2 className="text-lg font-bold md:text-[26px]">
					지금 인기 있는 상품
				</h2>
				<ol className="flex flex-col gap-2.5 md:grid md:grid-cols-3 md:gap-4">
					{popularProducts.map((product, index) => (
						<li key={product.id}>
							<PopularProductItem product={product} rank={index + 1} />
						</li>
					))}
				</ol>
			</section>
		</main>
	);
}

export default HomePage;
