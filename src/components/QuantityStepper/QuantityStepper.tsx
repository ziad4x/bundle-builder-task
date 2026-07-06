import React from 'react';
import { Minus, Plus } from 'lucide-react';

interface QuantityStepperProps {
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
  ariaLabel?: string;
  size?: 'sm' | 'md';
}

export const QuantityStepper: React.FC<QuantityStepperProps> = ({
  quantity,
  onIncrement,
  onDecrement,
  ariaLabel = 'Quantity selector',
  size = 'md',
}) => {
  const isSm = size === 'sm';

  return (
    <div
      className={`inline-flex items-center gap-0 border border-zinc-200 rounded-full bg-white select-none overflow-hidden ${
        isSm ? 'h-7' : 'h-8'
      }`}
      aria-label={ariaLabel}
    >
      {/* Decrement */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onDecrement();
        }}
        disabled={quantity <= 0}
        className={`flex items-center justify-center text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-100 cursor-pointer ${
          isSm ? 'w-6 h-7 text-[11px]' : 'w-7 h-8'
        }`}
        aria-label="Decrease quantity"
      >
        <Minus className={isSm ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
      </button>

      {/* Count */}
      <span
        className={`font-bold text-zinc-950 tabular-nums text-center ${
          isSm ? 'w-5 text-[11px]' : 'w-6 text-xs'
        }`}
        aria-live="polite"
      >
        {quantity}
      </span>

      {/* Increment */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onIncrement();
        }}
        className={`flex items-center justify-center text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 transition-all duration-100 cursor-pointer ${
          isSm ? 'w-6 h-7' : 'w-7 h-8'
        }`}
        aria-label="Increase quantity"
      >
        <Plus className={isSm ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
      </button>
    </div>
  );
};
