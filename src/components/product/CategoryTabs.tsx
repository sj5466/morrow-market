import type { CategoryFilterProps } from '@/types/product';

function CategoryTabs({ category }: { category: CategoryFilterProps }) {
	const {
		list: categories,
		selectedId: selectedCategoryId,
		onSelect: onSelect,
	} = category;

	return (
		<div
			role="tablist"
			aria-label="카테고리"
			className="flex gap-1.5 rounded-full border border-line bg-surface p-1"
		>
			{categories.map((category) => (
				<button
					key={category.id}
					type="button"
					role="tab"
					onClick={() => onSelect(category.id)}
					aria-selected={category.selected}
					value={selectedCategoryId}
					className={`h-10 flex-1 rounded-full text-[13px] font-medium ${
						category.selected ? 'bg-primary text-white' : 'text-ink'
					}`}
				>
					{category.name}
				</button>
			))}
		</div>
	);
}

export default CategoryTabs;
