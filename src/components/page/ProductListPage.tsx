import { useState } from 'react';
import { categories, products, sortList } from '@/data/products';
import type { CategoryId, PriceRangeId, SortKey } from '@/types/product';
import {
	countByCategory,
	filterProducts,
	paginate,
	sortProducts,
} from '@/utils/productFilter';
import Icon from '@/components/common/Icon';
import Pagination from '@/components/common/Pagination';
import PriceFilterChip from '@/components/product/PriceFilterChip';
import SortSelect from '@/components/product/SortSelect';
import ProductListHeader from '@/components/product/ProductListHeader';
import CategoryTabs from '@/components/product/CategoryTabs';
import CategorySidebar from '@/components/product/CategorySidebar';
import ProductGrid from '@/components/product/ProductGrid';
import SkinPlanToggle from '@/components/product/SkinPlanToggle';
import PriceFilterBox from '@/components/product/PriceFilterBox';

const DEFAULT_SORT: SortKey = 'popular';
const PAGE_SIZE = 12; // 한 페이지 상품 개수
/**
 * ProductListPage 컴포넌트
 * 상품 목록 페이지를 렌더링합니다.
 */

function ProductListPage() {
	const [category, setCategory] = useState<CategoryId>('total');
	const [sort, setSort] = useState<SortKey>(DEFAULT_SORT);
	const [skinOnly, setSkinOnly] = useState(false);
	const [onlySale, setOnlySale] = useState(false);
	const [priceRange, setPriceRange] = useState<PriceRangeId | null>(null);
	const [currentPage, setCurrentPage] = useState(0);

	// api 붙이면 서버(MSW)에서 처리할 부분
	const filtered = filterProducts(products, {
		category,
		skinOnly,
		onlySale,
		priceRange,
	});
	const sorted = sortProducts(filtered, sort);
	const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
	const pageProducts = paginate(sorted, currentPage, PAGE_SIZE);

	// 필터 바뀌면 1페이지로 초기화
	const handleCategoryChange = (id: CategoryId) => {
		setCategory(id);
		setCurrentPage(0);
	};
	const handleSortChange = (key: SortKey) => {
		setSort(key);
		setCurrentPage(0);
	};
	const handleSkinOnlyChange = (checked: boolean) => {
		setSkinOnly(checked);
		setCurrentPage(0);
	};
	const handleOnlySaleChange = (checked: boolean) => {
		setOnlySale(checked);
		setCurrentPage(0);
	};
	const handlePriceRangeChange = (range: PriceRangeId | null) => {
		setPriceRange(range);
		setCurrentPage(0);
	};
	const handleResetFilters = () => {
		setCategory('total');
		setSkinOnly(false);
		setOnlySale(false);
		setPriceRange(null);
		setCurrentPage(0);
	};

	const categoryFilter = {
		list: categories,
		selectedId: category,
		onSelect: handleCategoryChange,
	};

	return (
		<main className="mx-auto flex max-w-[1200px] flex-col gap-3.5 px-5 pb-32 md:gap-6 md:px-6 md:pb-20 md:pt-7">
			<ProductListHeader />
			{/* 모바일 필터: 카테고리 탭 + 칩 + 정렬 */}
			<div className="flex flex-col gap-3.5 md:hidden">
				<CategoryTabs category={categoryFilter} />
				<div className="flex items-center gap-2">
					<PriceFilterChip
						filter={{
							label: '내 피부 맞춤',
							pressed: skinOnly,
							onClick: () => handleSkinOnlyChange(!skinOnly),
							icon: <Icon name="leaf" className="size-3.5" strokeWidth={2} />,
						}}
					/>
					<PriceFilterChip
						filter={{
							label: '할인 상품',
							pressed: onlySale,
							onClick: () => handleOnlySaleChange(!onlySale),
						}}
					/>
					<label className="ml-auto">
						<span className="label-hidden">정렬</span>
						<SortSelect
							sortList={sortList}
							mode="mobile"
							selectedSortId={sort}
							onChangeSortId={handleSortChange}
						/>
					</label>
				</div>
				<p className="text-[13px] text-sub" aria-live="polite">
					총 <strong className="text-ink">{sorted.length}</strong>개 상품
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
							...categoryFilter,
							getCount: (id) => countByCategory(products, id),
						}}
					/>
					<SkinPlanToggle checked={skinOnly} onChange={handleSkinOnlyChange} />
					<PriceFilterBox
						selected={priceRange}
						onChange={handlePriceRangeChange}
					/>
				</aside>

				<section
					aria-label="상품 목록"
					className="flex min-w-0 flex-1 flex-col gap-[18px]"
				>
					<div className="hidden items-center justify-between md:flex">
						<p className="text-sm text-sub" aria-live="polite">
							총 <strong className="text-ink">{sorted.length}</strong>개
						</p>
						<label>
							<span className="label-hidden">정렬</span>
							<SortSelect
								sortList={sortList}
								mode="desktop"
								selectedSortId={sort}
								onChangeSortId={handleSortChange}
							/>
						</label>
					</div>

					{sorted.length === 0 ? (
						<div className="flex flex-col items-center gap-3 rounded-3xl border border-line bg-surface px-6 py-14 text-center">
							<p className="font-bold">조건에 맞는 상품이 없어요</p>
							<p className="text-sm text-sub">
								필터를 줄이거나 초기화해 보세요.
							</p>
							<button
								type="button"
								onClick={handleResetFilters}
								className="mt-1 h-11 rounded-full border border-line px-6 text-sm font-medium hover:bg-mint-50"
							>
								필터 초기화
							</button>
						</div>
					) : (
						<>
							<ProductGrid products={pageProducts} />
							<Pagination
								totalPages={totalPages}
								currentPage={currentPage}
								onChangePage={setCurrentPage}
							/>
						</>
					)}
				</section>
			</div>
		</main>
	);
}

export default ProductListPage;
