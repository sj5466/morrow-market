import type { ProductImage } from '@/types/product';

type DetailGalleryProps = {
	images?: ProductImage[];
	selectedImage: ProductImage | null;
	onClickImg: (index: number) => void;
};
/**
 * DetailGallery 컴포넌트
 * 상품 상세 페이지의 이미지 갤러리를 렌더링합니다.
 */
function DetailGallery({
	images,
	selectedImage,
	onClickImg,
}: DetailGalleryProps) {
	return (
		<section
			aria-label="상품 이미지"
			className="hidden flex-1 flex-col gap-4 md:flex"
		>
			<div className="flex aspect-square items-center justify-center rounded-[40px] bg-mint-50">
				<div className="flex aspect-[3/4] w-[58%] items-center justify-center rounded-full bg-surface">
					{/* 클릭한 이미지가 오도록 작업 */}
					{selectedImage ? (
						<img
							src={selectedImage.src}
							alt={selectedImage.alt}
							className="w-[72%]"
						/>
					) : (
						images?.[0] && (
							<img
								src={images[0].src}
								alt={images[0].alt}
								className="w-[72%]"
							/>
						)
					)}
				</div>
			</div>
			<div className="grid grid-cols-4 gap-3">
				{images?.map((image, index) => (
					<button
						key={image.src}
						type="button"
						aria-label={`이미지 ${index + 1}`}
						aria-pressed={image === selectedImage ? 'true' : 'false'}
						onClick={() => onClickImg(index)}
						className={`flex aspect-square items-center justify-center rounded-[20px] border ${image === selectedImage ? 'border-2 border-primary bg-mint-50' : 'border border-line bg-[#F4F3EE]'}`}
					>
						<img src={image.src} alt={image.alt} className="w-1/2" />
					</button>
				))}
			</div>
		</section>
	);
}

export default DetailGallery;
