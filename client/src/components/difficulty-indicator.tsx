import { Star } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface DifficultyIndicatorProps {
  level: number;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export default function DifficultyIndicator({ level, showLabel = true, size = 'md' }: DifficultyIndicatorProps) {
  const { t } = useLanguage();
  
  const getDifficultyLabel = (level: number): string => {
    switch (level) {
      case 1: return t('difficulty.beginner');
      case 2: return t('difficulty.basic');
      case 3: return t('difficulty.intermediate');
      case 4: return t('difficulty.advanced');
      case 5: return t('difficulty.expert');
      default: return t('difficulty.beginner');
    }
  };

  const getDifficultyColor = (level: number): string => {
    switch (level) {
      case 1: return 'text-green-500';
      case 2: return 'text-yellow-500';
      case 3: return 'text-orange-500';
      case 4: return 'text-red-500';
      case 5: return 'text-purple-500';
      default: return 'text-gray-400';
    }
  };

  const getSizeClasses = (size: string): string => {
    switch (size) {
      case 'sm': return 'h-3 w-3';
      case 'md': return 'h-4 w-4';
      case 'lg': return 'h-5 w-5';
      default: return 'h-4 w-4';
    }
  };

  const getTextSize = (size: string): string => {
    switch (size) {
      case 'sm': return 'text-xs';
      case 'md': return 'text-sm';
      case 'lg': return 'text-base';
      default: return 'text-sm';
    }
  };

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${getSizeClasses(size)} ${
              star <= level 
                ? `${getDifficultyColor(level)} fill-current` 
                : 'text-gray-300'
            }`}
          />
        ))}
      </div>
      {showLabel && (
        <span className={`${getTextSize(size)} text-gray-600 font-medium`}>
          {getDifficultyLabel(level)}
        </span>
      )}
    </div>
  );
}