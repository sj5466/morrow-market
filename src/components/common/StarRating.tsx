import Icon from '@/components/common/Icon';
/**
 * StarRating 컴포넌트
 * 별점(rating)을 시각적으로 표시합니다.
 */
function StarRating({
	rating,
	size = 'size-4',
}: {
	rating: number;
	size?: string;
}) {
	const filledCount = Math.round(rating);
	return (
		<span
			className="tracking-[0.2em] text-primary"
			aria-label={`5점 만점에 ${rating}점`}
		>
			{Array.from({ length: 5 }, (_, i) => (
				<Icon
					key={i}
					name="star"
					filled={i < filledCount}
					className={size}
					strokeWidth={1.6}
				/>
			))}
		</span>
	);
}

export default StarRating;
