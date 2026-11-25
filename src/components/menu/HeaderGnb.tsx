import type { NavLink } from '@/types/navigation';

function HeaderGnb({ menus }: { menus: NavLink[] }) {
	return (
		<nav aria-label="카테고리" className="hidden gap-5 text-[15px] lg:flex">
			{menus.map((menu) => (
				<a
					key={menu.id}
					href={menu.to}
					className={menu.highlight ? 'font-bold text-primary' : 'hover:text-primary'}
				>
					{menu.label}
				</a>
			))}
		</nav>
	);
}

export default HeaderGnb;
