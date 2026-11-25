import Icon from '@/components/common/Icon';
import type { NavLink } from '@/types/navigation';

interface UserGnbProps {
	menus: NavLink[];
	cartCount: number;
}

/** 데스크톱 헤더 오른쪽 사용자 메뉴 */
function UserGnb({ menus, cartCount }: UserGnbProps) {
	return (
		<nav aria-label="사용자 메뉴" className="flex shrink-0 gap-1">
			{menus.map((menu) => {
				const showBadge = menu.showCartCount && cartCount > 0;
				return (
					<a
						key={menu.id}
						href={menu.to}
						aria-label={menu.showCartCount ? `${menu.label}, ${cartCount}개` : menu.label}
						className="relative flex size-11 items-center justify-center rounded-full hover:bg-mint-50"
					>
						{menu.icon && <Icon name={menu.icon} className="size-[22px]" />}
						{showBadge && (
							<span className="absolute right-1 top-1.5 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] text-white">
								{cartCount}
							</span>
						)}
					</a>
				);
			})}
		</nav>
	);
}

export default UserGnb;
