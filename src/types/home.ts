import type { CategoryId } from '@/types/product';

export interface Category {
	id: CategoryId;
	title: string;
	// 모바일용 짧은 문구
	subtitle: string;
	// 데스크톱용 긴 문구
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
	link: string;
	buttonText: string;
}
