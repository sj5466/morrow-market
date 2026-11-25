import Icon from '@/components/common/Icon';
import type { NavLink } from '@/types/navigation';

interface MobileUserGnbProps {
	menus: NavLink[];
	cartCount: number;
}

/** 모바일 헤더 오른쪽 메뉴 (검색, 장바구니) */
function MobileUserGnb({ menus, cartCount }: MobileUserGnbProps) {
	return (
		<nav aria-label="사용자 메뉴" className="flex gap-2">
			{menus.map((menu) => {
				const showBadge = menu.showCartCount && cartCount > 0;
				return (
					<a
						key={menu.id}
						href={menu.to}
						aria-label={menu.showCartCount ? `${menu.label}, ${cartCount}개` : menu.label}
						className="relative flex size-11 items-center justify-center rounded-full border border-line bg-surface"
					>
						{menu.icon && <Icon name={menu.icon} />}
						{showBadge && (
							<span className="absolute right-1.5 top-1.5 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] text-white">
								{cartCount}
							</span>
						)}
					</a>
				);
			})}
		</nav>
	);
}

export default MobileUserGnb;
