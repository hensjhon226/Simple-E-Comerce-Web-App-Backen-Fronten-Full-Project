
import React from 'react';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';
import { StarIcon as StarIconOutline } from '@heroicons/react/24/outline';

interface RatingProps {
  value: number;
  max?: number;
}

const Rating: React.FC<RatingProps> = ({ value, max = 5 }) => {
  const fullStars = Math.floor(value);
  const halfStar = value % 1 !== 0;
  const emptyStars = max - fullStars - (halfStar ? 1 : 0);

  return (
    <div className="flex items-center text-yellow-400">
      {[...Array(fullStars)].map((_, i) => (
        <StarIconSolid key={`full-${i}`} className="h-5 w-5" />
      ))}
      {/* We are not displaying half stars for simplicity */}
      {[...Array(emptyStars + (halfStar ? 1 : 0))].map((_, i) => (
        <StarIconOutline key={`empty-${i}`} className="h-5 w-5" />
      ))}
    </div>
  );
};

export default Rating;
