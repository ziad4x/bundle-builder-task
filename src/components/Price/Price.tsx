import React from 'react';
import { formatCurrency } from '../../utils/pricing';

interface PriceProps {
  amount: number;
  className?: string;
  monthly?: boolean;
  compareAtAmount?: number;
}

export const Price: React.FC<PriceProps> = ({
  amount,
  className = '',
  monthly = false,
  compareAtAmount
}) => {
  return (
    <div className={`inline-flex items-baseline gap-1.5 ${className}`}>
      <span className="text-zinc-950 dark:text-zinc-50 font-mono">
        {formatCurrency(amount)}
        {monthly && (
          <span className="text-[10px] font-normal text-zinc-400 dark:text-zinc-500 ml-0.5">
            /mo
          </span>
        )}
      </span>
      {compareAtAmount !== undefined && compareAtAmount > amount && (
        <span className="text-xs line-through text-zinc-450 dark:text-zinc-650 font-mono">
          {formatCurrency(compareAtAmount)}
        </span>
      )}
    </div>
  );
};
export default Price;
