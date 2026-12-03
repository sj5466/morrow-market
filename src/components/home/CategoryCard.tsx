import type { Category } from '@/types/home';

/**
 * CategoryCard 컴포넌트
 * 홈 페이지의 카테고리 카드를 렌더링합니다.
 */
function CategoryCard({ category }: { category: Category }) {
	return (
		<a
			href={`/products?category=${category.id}`}
			className="flex flex-col items-center gap-2 md:flex-row md:gap-4 md:rounded-[28px] md:border md:border-line md:bg-surface md:p-5"
		>
			<span className="flex size-[72px] shrink-0 items-center justify-center rounded-3xl bg-mint-50 md:h-[92px] md:w-[76px] md:rounded-full">
				<img
					src={category.img}
					alt=""
					className="h-14 w-[46px] md:h-[68px] md:w-14"
				/>
			</span>
			<span className="flex flex-col items-center gap-px md:items-start md:gap-1.5">
				<strong className="text-[13px] font-medium md:text-[17px] md:font-bold">
					{category.title}
				</strong>
				<span className="text-[10px] text-sub md:hidden">
					{category.subtitle}
				</span>
				<span className="hidden text-[13px] leading-normal text-sub md:inline">
					{category.description}
				</span>
			</span>
		</a>
	);
}

export default CategoryCard;
