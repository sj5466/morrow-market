type QuantityStepperProps = {
	value: number;
	onChange: (quantity: number) => void;
	min?: number;
	max?: number;
};

/** 수량 − / + 버튼. 상세 페이지와 장바구니에서 같이 쓴다 */
function QuantityStepper({ value, onChange, min = 1, max = 99 }: QuantityStepperProps) {
	return (
		<div className="flex items-center gap-1">
			<button
				type="button"
				aria-label="수량 줄이기"
				disabled={value <= min}
				onClick={() => onChange(value - 1)}
				className="flex size-11 items-center justify-center rounded-full bg-mint-50 disabled:opacity-40"
			>
				<svg
					className="size-4"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth="2.2"
					strokeLinecap="round"
					strokeLinejoin="round"
					aria-hidden="true"
				>
					<path d="M5 12h14" />
				</svg>
			</button>
			<span aria-live="polite" className="w-10 text-center font-bold">
				{value}
			</span>
			<button
				type="button"
				aria-label="수량 늘리기"
				disabled={value >= max}
				onClick={() => onChange(value + 1)}
				className="flex size-11 items-center justify-center rounded-full bg-mint-50 disabled:opacity-40"
			>
				<svg
					className="size-4"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth="2.2"
					strokeLinecap="round"
					strokeLinejoin="round"
					aria-hidden="true"
				>
					<path d="M12 5v14M5 12h14" />
				</svg>
			</button>
		</div>
	);
}

export default QuantityStepper;
