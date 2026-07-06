import React from "react";
import type { Product } from "../../types/bundle";
import { useBundleStore } from "../../store/bundleStore";
import { VariantSelector } from "../VariantSelector/VariantSelector";
import { QuantityStepper } from "../QuantityStepper/QuantityStepper";

interface ProductCardProps {
  product: Product;
}

function formatPrice(value: number) {
  return `$${value.toFixed(2)}`;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const {
    selectedVariant,
    quantities,
    setSelectedVariant,
    incrementQuantity,
    decrementQuantity,
    setActiveModalProduct,
  } = useBundleStore();

  const activeVariantId =
    product.variants && product.variants.length > 0
      ? selectedVariant[product.id] || product.variants[0].id
      : "default";

  const quantity =
    (quantities[product.id] && quantities[product.id][activeVariantId]) || 0;

  const productQuantities = quantities[product.id] || {};
  const totalQuantity = Object.values(productQuantities).reduce(
    (acc, qty) => acc + qty,
    0,
  );
  const isSelected = totalQuantity > 0;

  const currentVariant = product.variants?.find(
    (v) => v.id === activeVariantId,
  );
  const displayPrice =
    currentVariant?.price !== undefined ? currentVariant.price : product.price;
  const displayComparePrice =
    currentVariant?.compareAtPrice !== undefined
      ? currentVariant.compareAtPrice
      : product.compareAtPrice;

  const isHub = product.isRequired;
  const isFree = product.price === 0;

  const displayImage = currentVariant?.image || product.image;

  return (
    <div
      className={`relative flex flex-col rounded-xl bg-white border transition-all duration-200 overflow-hidden ${
        isSelected
          ? "border-[#4E2FD2] shadow-md ring-2 ring-[#4E2FD2]/15"
          : "border-zinc-200 hover:border-zinc-300 hover:shadow-sm"
      }`}
    >
      {product.badge && (
        <span
          className={`absolute top-2 left-2 z-10 px-1.5 py-0.5 text-[9px] font-bold rounded-full ${
            product.savePct && product.savePct > 0
              ? "bg-emerald-500 text-white"
              : product.badge === "Required"
                ? "bg-amber-100 text-amber-700 border border-amber-200"
                : product.badge === "Best Value"
                  ? "bg-[#4E2FD2] text-white"
                  : "bg-zinc-100 text-zinc-600 border border-zinc-200"
          }`}
        >
          {product.badge}
        </span>
      )}

      <div className="w-full h-32 flex items-center justify-center bg-zinc-50 border-b border-zinc-100 p-2 overflow-hidden">
        {product.category === "plans" ? (
          <div className="flex flex-col items-center justify-center text-center">
            <div className="w-10 h-10 rounded-full bg-[#4E2FD2]/10 flex items-center justify-center mb-1">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#4E2FD2"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <span className="text-[9px] font-bold text-[#4E2FD2] uppercase tracking-widest">
              Service Plan
            </span>
          </div>
        ) : (
          <img
            src={displayImage}
            alt={product.name}
            className="max-h-24 max-w-full object-contain transition-transform duration-300 hover:scale-105"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = "none";
              const parent = target.parentElement!;
              parent.innerHTML = `
                <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:8px;text-align:center;">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                  <span style="font-size:9px;font-weight:600;color:#9CA3AF;">${product.name}</span>
                </div>`;
            }}
          />
        )}
      </div>

      <div className="flex flex-col flex-1 p-2.5 gap-2">
        <div className="space-y-0.5">
          <h4 className="text-xs font-extrabold text-zinc-900 leading-snug">
            {product.name}
          </h4>
          {!isHub && (
            <p className="text-[10px] text-zinc-500 leading-relaxed line-clamp-2">
              {product.description}
            </p>
          )}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveModalProduct(product);
            }}
            className="text-[10px] font-semibold text-[#4E2FD2] hover:text-[#3d24a8] underline underline-offset-2 transition-colors cursor-pointer"
          >
            Learn More
          </button>
        </div>

        {product.variants && product.variants.length > 0 && (
          <VariantSelector
            variants={product.variants}
            selectedVariantId={activeVariantId}
            onSelectVariant={(varId) => setSelectedVariant(product.id, varId)}
            productId={product.id}
          />
        )}

        <div className="flex items-center justify-between mt-auto pt-1">
          <div className="flex flex-col">
            {displayComparePrice && displayComparePrice > displayPrice && (
              <span className="text-[10px] font-semibold text-red-500 line-through leading-none mb-0.5">
                {formatPrice(displayComparePrice)}
              </span>
            )}
            <span
              className={`text-sm font-black leading-none ${
                isFree
                  ? "text-emerald-600"
                  : isSelected
                    ? "text-[#4E2FD2]"
                    : "text-zinc-900"
              }`}
            >
              {isFree ? "FREE" : formatPrice(displayPrice)}
              {product.category === "plans" && !isFree && (
                <span className="text-[9px] font-normal text-zinc-400 ml-0.5">
                  /mo
                </span>
              )}
            </span>
          </div>

          <QuantityStepper
            quantity={quantity}
            onIncrement={() => incrementQuantity(product.id, activeVariantId)}
            onDecrement={() => decrementQuantity(product.id, activeVariantId)}
            ariaLabel={`Quantity for ${product.name}`}
          />
        </div>
      </div>
    </div>
  );
};
