import type { Product } from '@/types/product';
import ProductCard from '@/components/product/ProductCard';
import Icon from '@/components/common/Icon';

/**
 * ProductGrid 컴포넌트
 * 상품 그리드를 렌더링합니다.
 */
function ProductGrid({ products }: { products: Product[] }) {
	return (
		<ul className="grid grid-cols-2 gap-x-3 gap-y-[18px] md:gap-x-[18px] md:gap-y-7 lg:grid-cols-3 xl:grid-cols-4">
			{products.map((product) => (
				<li className="flex flex-col gap-2.5" key={product.id}>
					<ProductCard
						product={product}
						action={
							<button
								type="button"
								aria-label="찜 해제"
								aria-pressed="true"
								className="absolute bottom-1.5 right-0.5 flex size-11 items-center justify-center rounded-full border border-line bg-surface text-primary"
							>
								<svg
									className="size-5"
									viewBox="0 0 24 24"
									fill="currentColor"
									stroke="currentColor"
									strokeWidth="1.8"
									strokeLinecap="round"
									strokeLinejoin="round"
									aria-hidden="true"
								>
									<Icon name="heart" className="size-5" strokeWidth={1.8} />
								</svg>
							</button>
						}
						showStats={true}
					/>
				</li>
			))}
		</ul>
	);
}

export default ProductGrid;
