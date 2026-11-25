import Icon from '@/components/common/Icon';
import { bottomTabs } from '@/data/navigation';

interface MobileBottomNavProps {
	/** 현재 주소. 3주 차에 React Router의 useLocation으로 바꾼다 */
	currentPath: string;
}

/** 모바일 하단 탭바 (768px 미만) */
function MobileBottomNav({ currentPath }: MobileBottomNavProps) {
	return (
		<nav
			aria-label="하단 메뉴"
			className="fixed inset-x-4 bottom-5 z-30 flex h-[68px] items-center justify-around rounded-full bg-surface shadow-[0_8px_24px_rgb(30_42_34/0.10)] md:hidden"
		>
			{bottomTabs.map((tab) => {
				const isActive = tab.to === currentPath;

				if (tab.featured) {
					return (
						<a
							key={tab.id}
							href={tab.to}
							aria-label={tab.label}
							aria-current={isActive ? 'page' : undefined}
							className="flex size-14 items-center justify-center rounded-full bg-primary text-white"
						>
							{tab.icon && <Icon name={tab.icon} className="size-6" />}
						</a>
					);
				}

				return (
					<a
						key={tab.id}
						href={tab.to}
						aria-label={tab.label}
						aria-current={isActive ? 'page' : undefined}
						className={`flex size-11 items-center justify-center ${isActive ? 'text-primary' : 'text-sub'}`}
					>
						{tab.icon && <Icon name={tab.icon} className="size-[22px]" strokeWidth={isActive ? 2 : 1.8} />}
					</a>
				);
			})}
		</nav>
	);
}

export default MobileBottomNav;
