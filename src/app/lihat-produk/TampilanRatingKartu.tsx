import { IconStar, IconStarHalf, IconStarFilled } from "@tabler/icons-react";

interface Props {
  rating: number;
  jumlahUlasan: number;
}

export default function TampilanRatingKartu({ rating, jumlahUlasan }: Props) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className="flex items-center gap-1 mt-2 text-yellow-500 text-sm">
      {Array.from({ length: fullStars }).map((_, i) => (
        <IconStarFilled key={`full-${i}`} size={16} />
      ))}
      {hasHalfStar && <IconStarHalf size={16} />}
      {Array.from({ length: emptyStars }).map((_, i) => (
        <IconStar key={`empty-${i}`} size={16} />
      ))}
      <span className="text-gray-500 text-xs ml-2">({jumlahUlasan})</span>
    </div>
  );
}
