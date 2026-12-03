import type { Banner } from '@/types/home';

/**
 * BannerCard 컴포넌트
 * 홈 페이지의 배너 카드를 렌더링합니다.
 */
function BannerCard({ banner }: { banner: Banner }) {
	return (
		<a
			href={banner.link}
			className="flex items-center gap-3 overflow-hidden rounded-[28px] bg-mint-100 p-5 md:flex-wrap md:justify-between md:gap-5 md:rounded-[32px] md:p-[clamp(24px,4vw,40px)]"
		>
			<div className="flex flex-1 flex-col gap-1.5 md:max-w-[560px] md:gap-2">
				<span className="font-mono text-[11px] tracking-[0.22em] text-primary-mid md:text-xs">
					{banner.label}
				</span>
				<strong className="text-[19px] leading-snug md:text-2xl">
					{banner.title}
					<br className="md:hidden" />
					<span className="hidden md:inline"> · </span>
					{banner.subtitle}
				</strong>
				<span className="text-xs text-sub md:text-sm">
					{banner.startDate} – {banner.endDate}
					<span className="hidden md:inline"> · {banner.description}</span>
				</span>
			</div>
			<span className="flex h-[132px] w-28 shrink-0 items-center justify-center rounded-full bg-surface md:hidden">
				<img src={banner.img} alt="" className="h-[110px] w-24" />
			</span>
			<span className="hidden h-[52px] items-center rounded-full bg-primary px-[26px] text-[15px] font-bold text-white md:flex">
				{banner.buttonText}
			</span>
		</a>
	);
}

export default BannerCard;
