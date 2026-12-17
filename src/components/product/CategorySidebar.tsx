import type { CategoryFilterProps } from '@/types/product';
/**
 * CategorySidebar 컴포넌트
 * 상품 카테고리 사이드바를 렌더링합니다.
 */
function CategorySidebar({ category }: { category: CategoryFilterProps }) {
	const { list: categories, selectedId, onSelect, getCount } = category;

	return (
		<section className="flex flex-col gap-1.5 rounded-3xl border border-line bg-surface p-[18px]">
			<h2 className="mb-1.5 text-[15px] font-bold">카테고리</h2>
			<ul className="flex flex-col gap-1.5">
				{categories.map((item) => {
					const selected = item.id === selectedId;
					return (
						<li key={item.id}>
							<button
								type="button"
								aria-pressed={selected}
								onClick={() => onSelect(item.id)}
								className={`flex h-10 w-full items-center justify-between rounded-xl px-3 text-sm hover:bg-mint-50 ${
									selected ? 'bg-mint-100 font-bold text-primary' : ''
								}`}
							>
								<span>{item.name}</span>
								{getCount && (
									<span className="text-xs font-normal text-sub">
										{getCount(item.id)}
									</span>
								)}
							</button>
						</li>
					);
				})}
			</ul>
		</section>
	);
}

export default CategorySidebar;
