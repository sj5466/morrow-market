import { useState } from 'react';
import { categories, products, sortList } from '@/data/products';
import { mobileFilterList } from '@/data/products';
import PriceFilterChip from '@/components/product/PriceFilterChip';

import Pagination from '@/components/common/Pagination';
import SortSelect from '@/components/product/SortSelect';
import ProductListHeader from '@/components/product/ProductListHeader';
import CategoryTabs from '@/components/product/CategoryTabs';
import CategorySidebar from '@/components/product/CategorySidebar';
import ProductGrid from '@/components/product/ProductGrid';
import SkinPlanToggle from '@/components/product/SkinPlanToggle';
import PriceFilterBox from '@/components/product/PriceFilterBox';

const DEFAULT_SORT = 'cb1';
const DEFAULT_PAGE_LIMIT = 12; // 페이지 안에 표시될 상품 개수

function ProductListPage() {
	const category = categories.find((category) => category.selected);
	const [selectedCategoryId, setSelectedCategoryId] = useState(category?.id);
	const [selectedSortId, setSelectedSortId] = useState(DEFAULT_SORT);
	const [currentPage, setCurrentPage] = useState(0);

	// api 만들기 전 임시로 데이터 필터 함 => 상태관리에 넣어서 임시로 쓸 예정
	const filteredCategotyProducts = (categoryId: string) => {
		return categoryId === 'total'
			? products
			: products.filter((product) => product.category === categoryId);
	};

	// api 만들기 전 임시로 데이터 필터 함
	const handleCountLength = (categoryId: string) => {
		let list = [...products];
		if (categoryId !== 'total') {
			list = list.filter((product) => product.category === categoryId);
		}
		return list.length;
	};

	// api 만들기 전 임시로 데이터 필터 함 => 카테고리 필터 + 콤보박스 기준 정렬
	const visibleProducts = [
		...filteredCategotyProducts(selectedCategoryId!),
	].sort((a, b) => {
		switch (selectedSortId) {
			case 'cb1': //인기순
				return b.likeCount - a.likeCount;
			case 'cb2': // 낮은 가격
				return a.price - b.price;
			case 'cb3': // 높은 가격
				return b.price - a.price;
			case 'cb4': // 리뷰 많은 순
				return b.reviewCount - a.reviewCount;
			default:
				return 0;
		}
	});

	//  api 만들기 전 임시로 데이터 필터 함 => 현재 페이지에 표시될 상품 목록
	const currentPageProducts = visibleProducts.slice(
		currentPage * DEFAULT_PAGE_LIMIT,
		(currentPage + 1) * DEFAULT_PAGE_LIMIT,
	);

	// 전체 페이지 수 계산
	const totalPages = Math.ceil(visibleProducts.length / DEFAULT_PAGE_LIMIT);

	// 메뉴 클릭할 때랑 카테고리 클릭 할 때 같이 사용하기 예정 => 상태관리에 넣어서 사용 예정
	const handleSelectedCategory = (categoryId: string) => {
		setSelectedCategoryId(categoryId);
		setCurrentPage(0); // 카테고리 변경 시 페이지 초기화

		categories.map((category) => {
			category.selected = false;
		});

		const selectedCategory = categories.find(
			(category) => category.id === categoryId,
		);
		if (selectedCategory) selectedCategory.selected = true;
	};

	return (
		<main className="mx-auto flex max-w-[1200px] flex-col gap-3.5 px-5 pb-32 md:gap-6 md:px-6 md:pb-20 md:pt-7">
			<ProductListHeader />
			{/* 모바일 필터: 카테고리 탭 + 칩 + 정렬 */}
			<div className="flex flex-col gap-3.5 md:hidden">
				<CategoryTabs
					category={{
						list: categories,
						selectedId: selectedCategoryId!,
						onSelect: handleSelectedCategory,
					}}
				/>
				<div className="flex items-center gap-2">
					{Object.entries(mobileFilterList).map(([key, value]) => (
						<PriceFilterChip
							key={key}
							filter={{
								label: value,
								pressed: false,
								mode: 'desktop',
								onClick: () => {},
								icon: key === 'mfc1',
							}}
						/>
					))}
					<label className="ml-auto">
						<span className="label-hidden">정렬</span>
						<SortSelect
							sortList={sortList}
							mode="mobile"
							selectedSortId={selectedSortId}
							onChangeSortId={setSelectedSortId}
						/>
					</label>
				</div>
				<p className="text-[13px] text-sub">
					총{' '}
					<strong className="text-ink">
						{handleCountLength(selectedCategoryId!)}
					</strong>
					개 상품
				</p>
			</div>
			<div className="flex items-start gap-8">
				{/* 데스크톱 필터 사이드바 */}
				<aside
					aria-label="필터"
					className="hidden w-[240px] shrink-0 flex-col gap-4 md:flex"
				>
					<CategorySidebar
						category={{
							list: categories,
							selectedId: selectedCategoryId!,
							onSelect: handleSelectedCategory,
							onCountLength: handleCountLength,
						}}
					/>
					{/* MY SKIN PLAN  */}
					<SkinPlanToggle />
					{/* 가격대 필터 */}
					<PriceFilterBox />
				</aside>

				<section
					aria-label="상품 목록"
					className="flex min-w-0 flex-1 flex-col gap-[18px]"
				>
					<div className="hidden items-center justify-between md:flex">
						<p className="text-sm text-sub">
							총{' '}
							<strong className="text-ink">
								{handleCountLength(selectedCategoryId!)}
							</strong>
							개
						</p>
						<label>
							<span className="label-hidden">정렬</span>
							<SortSelect
								sortList={sortList}
								mode="desktop"
								selectedSortId={selectedSortId}
								onChangeSortId={setSelectedSortId}
							/>
						</label>
					</div>
					{/* 상품 목록 그리드 */}
					<ProductGrid products={currentPageProducts} />
					{/* 페이징 네이션  */}
					<Pagination
						totalPages={totalPages}
						currentPage={currentPage}
						onChangePage={setCurrentPage}
					/>
				</section>
			</div>
		</main>
	);
}

export default ProductListPage;
