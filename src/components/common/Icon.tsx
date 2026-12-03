import type { ReactNode } from 'react';
import type { IconName } from '@/types/navigation';

const ICON_SHAPES: Record<IconName, ReactNode> = {
	home: <path d="M4 11l8-7 8 7v9H4z" />,
	grid: (
		<>
			<rect x="4" y="4" width="7" height="7" rx="2" />
			<rect x="13" y="4" width="7" height="7" rx="2" />
			<rect x="4" y="13" width="7" height="7" rx="2" />
			<rect x="13" y="13" width="7" height="7" rx="2" />
		</>
	),
	leaf: (
		<>
			<path d="M6 18c0-8 5-12 13-12 0 8-4 13-12 13" />
			<path d="M6 18l7-7" />
		</>
	),
	heart: (
		<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
	),
	user: (
		<>
			<circle cx="12" cy="8" r="4" />
			<path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6" />
		</>
	),
	search: (
		<>
			<circle cx="11" cy="11" r="7" />
			<path d="M20 20l-3.5-3.5" />
		</>
	),
	bag: (
		<>
			<path d="M5 8h14l-1 12H6z" />
			<path d="M9 8a3 3 0 0 1 6 0" />
		</>
	),
	next: <path d="M9 6l6 6-6 6" />,
	check: <path d="M5 12l5 5 9-10" />,
	plus: <path d="M12 5v14M5 12h14" />,
	minus: <path d="M5 12h14" />,
	close: <path d="M6 6l12 12M18 6L6 18" />,
	prev: <path d="M15 6l-6 6 6 6" />,
	cart: (
		<>
			<path d="M5 8h14l-1 12H6z" />
			<path d="M9 8a3 3 0 0 1 6 0" />
		</>
	),
	star: (
		<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8L3.5 9.7l5.9-.9z" />
	),
};

interface IconProps {
	name: IconName;
	className?: string;
	strokeWidth?: number;
	// 찜한 하트처럼 채운 아이콘
	filled?: boolean;
}

function Icon({
	name,
	className = 'size-5',
	strokeWidth = 1.8,
	filled = false,
}: IconProps) {
	return (
		<svg
			className={className}
			viewBox="0 0 24 24"
			fill={filled ? 'currentColor' : 'none'}
			stroke="currentColor"
			strokeWidth={strokeWidth}
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
		>
			{ICON_SHAPES[name]}
		</svg>
	);
}

export default Icon;
