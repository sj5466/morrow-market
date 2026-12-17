type SkinPlanToggleProps = {
	checked: boolean;
	onChange: (checked: boolean) => void;
};
/**
 * SkinPlanToggle 컴포넌트
 * 내 피부 맞춤 보기 토글을 렌더링합니다.
 */
function SkinPlanToggle({ checked, onChange }: SkinPlanToggleProps) {
	return (
		<section className="relative overflow-hidden rounded-3xl bg-forest p-[18px] text-white">
			<picture>
				<source media="(min-width: 768px)" srcSet="/images/foliage-wide.jpg" />
				<img
					src="/images/foliage.jpg"
					alt=""
					className="absolute inset-0 size-full object-cover"
				/>
			</picture>
			<div className="glass absolute inset-0 rounded-3xl border-0 shadow-none"></div>
			<div className="relative flex flex-col gap-2.5">
				<span className="font-mono text-[11px] tracking-[0.22em]">
					MY SKIN PLAN
				</span>
				{/* TODO: 프로필 데이터 연결 */}
				<strong className="text-[15px]">수부지 · 민감 피부</strong>
				<button
					type="button"
					role="switch"
					aria-checked={checked}
					onClick={() => onChange(!checked)}
					className="glass-btn flex h-11 items-center justify-between rounded-full pl-4 pr-1.5 text-sm"
				>
					내 피부 맞춤만 보기
					<span
						className={`flex h-7 w-11 items-center rounded-full p-[3px] transition-colors ${
							checked ? 'justify-end bg-primary' : 'justify-start bg-white/30'
						}`}
					>
						<span className="size-[22px] rounded-full bg-white"></span>
					</span>
				</button>
			</div>
		</section>
	);
}

export default SkinPlanToggle;
