import { Link } from 'react-router';
import Icon from '@/components/common/Icon';

/**
 * 404 페이지.
 * RootLayout 안(path: '*')과 errorElement(레이아웃 없음) 양쪽에서 쓰이므로
 * Header에 의존하지 않고 이 화면만으로 홈에 돌아갈 수 있게 구성한다.
 */
function NotFoundPage() {
	return (
		<main className="flex min-h-[calc(100dvh-160px)] items-center justify-center px-5 py-10 md:min-h-[70vh]">
			<section
				aria-labelledby="not-found-title"
				className="relative w-full max-w-[720px] overflow-hidden rounded-[32px] bg-forest shadow-[0_12px_30px_rgb(20_50_32/0.16)] md:rounded-[36px]"
			>
				<picture>
					<source media="(min-width: 768px)" srcSet="/images/foliage-wide.jpg" />
					<img src="/images/foliage.jpg" alt="" className="absolute inset-0 size-full object-cover" />
				</picture>
				<div className="absolute inset-0 bg-gradient-to-b from-black/15 to-black/35" />

				<div className="relative flex min-h-[420px] flex-col items-center justify-center gap-6 p-6 text-center md:min-h-[460px] md:p-12">
					<span className="font-mono text-xs tracking-[0.3em] text-white/90">PAGE NOT FOUND</span>

					<p aria-hidden="true" className="text-glow font-mono text-[clamp(72px,18vw,128px)] font-bold leading-none text-white/95">
						404
					</p>

					<div className="glass flex w-full max-w-[420px] flex-col items-center gap-5 rounded-[28px] p-6">
						<span className="glass-btn grid size-11 place-items-center rounded-full">
							<Icon name="leaf" className="size-5" strokeWidth={1.8} />
						</span>

						<div className="flex flex-col gap-2">
							<h1 id="not-found-title" className="text-glow text-xl font-bold leading-snug md:text-2xl">
								찾으시는 페이지가
								<br />
								아직 자라지 않았어요
							</h1>
							<p className="text-glow text-sm leading-relaxed text-white/90">
								주소가 바뀌었거나 삭제된 페이지예요.
								<br className="md:hidden" /> 입력한 주소를 다시 확인해 주세요.
							</p>
						</div>

						<div className="flex w-full flex-col gap-2 sm:flex-row">
							<Link
								to="/"
								className="flex h-12 flex-1 items-center justify-center gap-1.5 rounded-full bg-white/95 text-sm font-bold text-primary"
							>
								홈으로 가기
							</Link>
							<Link
								to="/products"
								className="glass-btn flex h-12 flex-1 items-center justify-center gap-1.5 rounded-full text-sm"
							>
								전체 상품 보기
								<Icon name="next" className="size-4" strokeWidth={2} />
							</Link>
						</div>
					</div>
				</div>
			</section>
		</main>
	);
}

export default NotFoundPage;
