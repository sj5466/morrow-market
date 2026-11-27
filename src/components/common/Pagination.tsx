const DEFAULT_LIMIT = 5; // 페이지 버튼 최대 개수

function Pagination({
	totalPages,
	currentPage,
	onChangePage,
}: {
	totalPages: number;
	currentPage: number;
	onChangePage: (page: number) => void;
}) {
	const pageNumbers = Array.from({ length: totalPages }, (_, index) => index); // 페이지 번호 배열 생성

	const limitStart = Math.max(
		Math.min(
			currentPage - Math.floor(DEFAULT_LIMIT / 2),
			totalPages - DEFAULT_LIMIT,
		),
		0,
	);
	const limitEnd = Math.min(limitStart + DEFAULT_LIMIT, totalPages);

	const isFirstPage = currentPage === 0; // 현재 페이지가 첫 페이지인지 여부
	const isLastPage = currentPage === totalPages - 1; // 현재 페이지가 마지막 페이지인지 여부

	const prevPage = () => {
		onChangePage(Math.max(currentPage - 1, 0));
	};

	const nextPage = () => {
		onChangePage(Math.min(currentPage + 1, totalPages - 1));
	};

	return (
		<nav
			aria-label="페이지"
			className="flex justify-center gap-1.5 pt-3 md:pt-4"
		>
			<button
				type="button"
				aria-label="이전 페이지"
				className={`flex size-11 ${isFirstPage ? 'invisible' : ''} items-center justify-center rounded-full border border-line bg-surface text-sm disabled:opacity-50`}
				onClick={() => prevPage()}
			>
				<svg
					className="size-4"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth="2"
					strokeLinecap="round"
					strokeLinejoin="round"
					aria-hidden="true"
				>
					<path d="M15 6l-6 6 6 6" />
				</svg>
			</button>

			{pageNumbers.slice(limitStart, limitEnd).map((index) => {
				return (
					<button
						key={index}
						type="button"
						aria-current={index === currentPage ? 'page' : undefined}
						className={`flex size-11 items-center justify-center rounded-full text-sm ${index === currentPage ? 'bg-primary text-white' : 'border border-line bg-surface'}`}
						onClick={() => onChangePage(index)}
					>
						{index + 1}
					</button>
				);
			})}

			<button
				type="button"
				aria-label="다음 페이지"
				className={`flex size-11 ${isLastPage ? 'invisible' : ''} items-center justify-center rounded-full border border-line bg-surface text-sm disabled:opacity-50`}
				onClick={() => nextPage()}
			>
				<svg
					className="size-4"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth="2"
					strokeLinecap="round"
					strokeLinejoin="round"
					aria-hidden="true"
				>
					<path d="M9 6l6 6-6 6" />
				</svg>
			</button>
		</nav>
	);
}

export default Pagination;
