import { formatNumber } from '@/utils/price.ts';

/**
 * DetailTabs 컴포넌트
 * 상품 상세 페이지의 탭 버튼을 렌더링합니다.
 */

type DetailTabsProps = {
	tabKey: string;
	isSelected: boolean;
	label: string;
	onSelectedTab: (key: string) => void;
	detail: {
		reviewCount?: number;
	};
};

const DetailTabs = ({
	tabKey,
	label,
	isSelected,
	onSelectedTab,
	detail,
}: DetailTabsProps) => {
	return (
		<button
			type="button"
			role="tab"
			aria-selected={isSelected}
			onClick={() => onSelectedTab(tabKey)}
			className={`h-[52px] shrink-0 px-5 text-[15px] ${
				isSelected
					? 'font-bold shadow-[inset_0_-2px_0_var(--color-primary)]'
					: 'text-sub'
			}`}
		>
			{tabKey === 'review'
				? `${label} ${formatNumber(detail?.reviewCount ?? 0)}`
				: label}
		</button>
	);
};

export default DetailTabs;
