import type { CategoryId } from '@/types/product';

export interface Category {
	id: CategoryId;
	title: string;
	/** 모바일에서 보이는 짧은 기준 */
	subtitle: string;
	/** 데스크톱에서 보이는 긴 기준 */
	description: string;
	img: string;
}

export interface Banner {
	id: number;
	label: string;
	title: string;
	subtitle: string;
	startDate: string;
	endDate: string;
	description: string;
	img: string;
	/** 배너는 기획전마다 목적지가 달라서 링크를 데이터로 둔다 */
	link: string;
	buttonText: string;
}
