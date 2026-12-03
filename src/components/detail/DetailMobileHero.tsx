import { Link } from 'react-router';
import Icon from '@/components/common/Icon';
import type { ProductImage } from '@/types/product';

/**
 * DetailMobileHero 컴포넌트
 * 모바일 화면에서 상품 상세 페이지의 히어로 섹션을 렌더링합니다.
 */

type DetailMobileHeroProps = {
	images?: ProductImage[];
	selectedImage: ProductImage | null;
	selectedImageIndex: number;
	onClickImg: (index: number) => void;
};

function DetailMobileHero({
	images,
	selectedImage,
	selectedImageIndex,
	onClickImg,
}: DetailMobileHeroProps) {
	return (
		<div className="relative bg-mint-100 md:hidden">
			<div className="flex items-center justify-between px-5 pt-6">
				<Link
					to="/products"
					aria-label="뒤로"
					className="flex size-11 items-center justify-center rounded-full border border-line bg-surface"
				>
					<Icon name="prev" className="size-5" strokeWidth={2} />
				</Link>
			</div>
			<div className="flex h-[280px] items-center justify-center">
				<div className="flex h-[270px] w-[200px] items-center justify-center rounded-full bg-mint-50">
					{selectedImage && (
						<img
							src={selectedImage.src}
							alt={selectedImage.alt}
							className="h-[180px] w-[150px]"
						/>
					)}
				</div>
			</div>
			<div className="flex justify-center gap-1.5 pb-14 pt-3">
				{images?.map((_, index) => (
					<button
						key={index}
						type="button"
						aria-label={`${index + 1}번째 이미지 보기`}
						aria-current={index === selectedImageIndex ? 'true' : undefined}
						className={` ${index === selectedImageIndex ? 'h-1.5 w-[18px] rounded-full bg-primary' : 'size-1.5 rounded-full bg-sage'}`}
						onClick={() => onClickImg(index)}
					></button>
				))}
			</div>
		</div>
	);
}

export default DetailMobileHero;
