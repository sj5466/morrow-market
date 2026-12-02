import Logo from '@/components/header/Logo';
import Search from '@/components/header/Search';
import HeaderGnb from '@/components/menu/HeaderGnb';
import MobileUserGnb from '@/components/menu/MobileUserGnb';
import UserGnb from '@/components/menu/UserGnb';
import { categoryMenus, mobileUserMenus, userMenus } from '@/data/navigation';

interface HeaderProps {
	cartCount: number;
	/** true면 모바일 헤더를 그리지 않는다 (상세 페이지처럼 자체 상단 UI가 있는 화면) */
	hideMobileHeader?: boolean;
}

function Header({ cartCount, hideMobileHeader = false }: HeaderProps) {
	return (
		<>
			{/* 모바일 헤더 (768px 미만) */}
			{!hideMobileHeader && (
				<header className="flex items-center justify-between px-5 pb-3 pt-6 md:hidden">
					<Logo className="font-mono text-sm tracking-[0.32em] text-primary" />
					<MobileUserGnb menus={mobileUserMenus} cartCount={cartCount} />
				</header>
			)}

			{/* 데스크톱 헤더 (768px 이상) */}
			<header className="sticky top-0 z-20 hidden border-b border-line bg-ivory/90 backdrop-blur-md md:block">
				<div className="mx-auto flex max-w-[1200px] items-center gap-7 px-6 py-3.5">
					<Logo className="shrink-0 font-mono text-[15px] tracking-[0.32em] text-primary" />
					<HeaderGnb menus={categoryMenus} />
					<Search onSearch={(keyword) => console.log('검색어:', keyword)} />
					<UserGnb menus={userMenus} cartCount={cartCount} />
				</div>
			</header>
		</>
	);
}

export default Header;
