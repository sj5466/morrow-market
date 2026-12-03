import Icon from '@/components/common/Icon';

function CheckCircle({ checked }: { checked: boolean }) {
	return (
		<span
			className={`flex size-6 shrink-0 items-center justify-center rounded-full border-[1.5px] ${
				checked ? 'border-primary bg-primary text-white' : 'border-check-off bg-surface text-transparent'
			}`}
		>
			<Icon name="check" className="size-3.5" strokeWidth={3} />
		</span>
	);
}

export default CheckCircle;
