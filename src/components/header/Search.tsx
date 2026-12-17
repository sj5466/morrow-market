import type { FormEvent } from 'react';
import Icon from '@/components/common/Icon';

interface SearchProps {
	onSearch: (keyword: string) => void;
}

/**
 * Search 컴포넌트
 * 상품 검색 폼을 렌더링합니다.
 */

function Search({ onSearch }: SearchProps) {
	const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		const keyword = String(
			new FormData(e.currentTarget).get('keyword') ?? '',
		).trim();
		if (!keyword) return;
		onSearch(keyword);
	};

	return (
		<form
			role="search"
			onSubmit={handleSubmit}
			className="ml-auto flex min-w-0 flex-1 lg:max-w-[360px]"
		>
			<label className="flex h-11 w-full min-w-0 items-center gap-2 rounded-full border border-line bg-surface px-4">
				<span className="text-sub">
					<Icon name="search" className="size-[18px]" />
				</span>
				<span className="label-hidden">상품 검색</span>
				<input
					type="search"
					name="keyword"
					placeholder="저자극 선크림, 유기농 그래놀라"
					className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-sub"
				/>
			</label>
		</form>
	);
}

export default Search;
