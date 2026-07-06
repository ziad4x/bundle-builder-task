import React from 'react';
import type { Variant } from '../../types/bundle';

interface VariantSelectorProps {
  variants: Variant[];
  selectedVariantId: string;
  onSelectVariant: (variantId: string) => void;
  productId: string;
}

export const VariantSelector: React.FC<VariantSelectorProps> = ({
  variants,
  selectedVariantId,
  onSelectVariant,
  productId,
}) => {
  return (
    <div className="flex items-center gap-2 flex-wrap" aria-label="Color options">
      {variants.map((variant) => {
        const isSelected = variant.id === selectedVariantId;
        return (
          <button
            key={variant.id}
            type="button"
            id={`variant-${productId}-${variant.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onSelectVariant(variant.id);
            }}
            title={variant.name}
            aria-pressed={isSelected}
            aria-label={variant.name}
            className={`inline-flex items-center gap-1.5 pl-1 pr-2.5 py-1 rounded-md border transition-all duration-150 cursor-pointer ${
              isSelected
                ? 'border-[#4E2FD2] bg-white shadow-sm ring-1 ring-[#4E2FD2]/20'
                : 'border-zinc-200 bg-white hover:border-zinc-300 hover:shadow-sm'
            }`}
          >
            {variant.image ? (
              <img
                src={variant.image}
                alt={variant.name}
                className="w-5 h-5 object-contain flex-shrink-0"
              />
            ) : (
              <span
                className="w-4 h-4 rounded-full border border-black/10 flex-shrink-0 ml-0.5"
                style={{ backgroundColor: variant.colorCode || '#e5e7eb' }}
              />
            )}
            <span className={`text-[10px] font-bold leading-none ${isSelected ? 'text-[#4E2FD2]' : 'text-zinc-700'}`}>
              {variant.name}
            </span>
          </button>
        );
      })}
    </div>
  );
};
