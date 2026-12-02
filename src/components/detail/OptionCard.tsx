import type { ProductOption } from '@/types/product';
import { formatPrice } from '@/utils/price';

type OptionCardProps = {
	option: ProductOption;
	selected: boolean;
	/** 클릭되면 내 옵션 id를 부모에게 알려준다 */
	onSelect: (id: string) => void;
};

/** 옵션(용량 · 구성 · 색상) 선택 카드 하나 */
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
