import type { CategoryFilterProps } from '@/types/product';

/**
 * CategoryTabs 컴포넌트
 * 상품 카테고리 탭을 렌더링합니다.
 */

function CategoryTabs({ category }: { category: CategoryFilterProps }) {
	const { list: categories, selectedId, onSelect } = category;

	return (
		<div
			role="group"
			aria-label="카테고리"
			className="flex gap-1.5 rounded-full border border-line bg-surface p-1"
		>
			{categories.map((item) => {
				const selected = item.id === selectedId;
				return (
					<button
						key={item.id}
						type="button"
						aria-pressed={selected}
						onClick={() => onSelect(item.id)}
						className={`h-10 flex-1 rounded-full text-[13px] font-medium ${
							selected ? 'bg-primary text-white' : 'text-ink'
						}`}
					>
						{item.name}
					</button>
				);
			})}
		</div>
	);
}

export default CategoryTabs;
