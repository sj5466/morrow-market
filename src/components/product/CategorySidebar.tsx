import type { CategoryFilterProps } from '@/types/product';

function CategorySidebar({ category }: { category: CategoryFilterProps }) {
	const {
		list: categories,
		selectedId: selectedCategoryId,
		onSelect: onSelect,
		onCountLength: onCountLength,
	} = category;

	return (
		<section className="flex flex-col gap-1.5 rounded-3xl border border-line bg-surface p-[18px]">
			<h2 className="mb-1.5 text-[15px] font-bold">카테고리</h2>
			<ul className="flex flex-col gap-1.5">
				{categories.map((category) => (
					<li key={category.id}>
						<button
							type="button"
							aria-pressed={category.selected}
							onClick={() => onSelect(category.id)}
							value={selectedCategoryId}
							className={`flex h-10 w-full items-center justify-between rounded-xl px-3 text-sm hover:bg-mint-50 ${category.selected ? 'bg-mint-100 font-bold text-primary' : ''}`}
						>
							<span>{category.name}</span>
							<span className="text-xs font-normal text-sub">
								{onCountLength?.(category.id)}
							</span>
						</button>
					</li>
				))}
			</ul>
		</section>
	);
}

export default CategorySidebar;
