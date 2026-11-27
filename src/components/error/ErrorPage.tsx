import { Link } from 'react-router';
import Icon from '@/components/common/Icon';

/**
 * 라우트 errorElement용 화면.
 * 렌더링 중 에러가 나면 RootLayout 대신 이 화면만 그려지므로
 * Header 없이도 로고 · 홈 이동 · 다시 시도가 가능하도록 단독으로 구성한다.
 */
function ErrorPage() {
	return (
		<div className="flex min-h-dvh flex-col bg-ivory">
			<header className="border-b border-line">
				<div className="mx-auto flex max-w-[1200px] items-center px-5 py-4 md:px-6">
					<Link to="/" className="font-mono text-sm font-bold tracking-[0.4em] text-primary">
						MORROW MARKET
					</Link>
				</div>
			</header>

			<main className="flex flex-1 items-center justify-center px-5 py-12">
				<section
					aria-labelledby="error-title"
					className="flex w-full max-w-[480px] flex-col items-center gap-6 rounded-[32px] border border-line bg-surface px-6 py-10 text-center shadow-[0_12px_30px_rgb(20_50_32/0.06)] md:px-10 md:py-12"
				>
					<span className="relative grid size-20 place-items-center rounded-full bg-mint-50 text-primary">
						<span className="absolute inset-2 rounded-full bg-mint-100" />
						<Icon name="leaf" className="relative size-8" strokeWidth={1.6} />
					</span>

					<div className="flex flex-col gap-2">
						<span className="font-mono text-[11px] tracking-[0.3em] text-sage">SOMETHING WENT WRONG</span>
						<h1 id="error-title" className="text-2xl font-bold leading-snug">
							잠시 문제가 생겼어요
						</h1>
						<p className="text-sm leading-relaxed text-sub">
							페이지를 불러오는 중 오류가 발생했어요.
							<br />
							잠시 후 다시 시도하거나 홈에서 다시 시작해 주세요.
						</p>
					</div>

					{/* 개발 중 에러 메시지를 보여줄 자리 (useRouteError로 채우기) */}

					<div className="flex w-full flex-col gap-2 sm:flex-row">
						<button
							type="button"
							onClick={() => window.location.reload()}
							className="flex h-12 flex-1 items-center justify-center rounded-full bg-primary text-sm font-bold text-white"
						>
							다시 시도
						</button>
						<Link
							to="/"
							className="flex h-12 flex-1 items-center justify-center gap-1.5 rounded-full border border-line bg-surface text-sm font-medium text-ink hover:bg-mint-50"
						>
							홈으로 가기
							<Icon name="next" className="size-4" strokeWidth={2} />
						</Link>
					</div>

					<p className="text-xs text-sub">
						문제가 계속되면 고객센터로 알려 주세요.
					</p>
				</section>
			</main>
		</div>
	);
}

export default ErrorPage;
