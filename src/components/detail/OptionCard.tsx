import type { ProductOption } from '@/types/product';
import { formatPrice } from '@/utils/price';

/**
 * OptionCard 컴포넌트
 * 상품 옵션을 선택할 수 있는 카드 버튼을 렌더링합니다.
 */

type OptionCardProps = {
	option: ProductOption;
	selected: boolean;
	onSelect: (id: string) => void;
};

function OptionCard({ option, selected, onSelect }: OptionCardProps) {
	return (
		<button
			type="button"
			aria-pressed={selected}
			onClick={() => onSelect(option.id)}
			className={`flex flex-col gap-0.5 rounded-[20px] border-[1.5px] px-4 py-3.5 text-left ${
				selected ? 'border-primary bg-mint-50' : 'border-line bg-surface'
			}`}
		>
			<strong className="text-[15px]">{option.label}</strong>
			<span className="text-[13px] text-sub">{formatPrice(option.price)}</span>
		</button>
	);
}

export default OptionCard;
