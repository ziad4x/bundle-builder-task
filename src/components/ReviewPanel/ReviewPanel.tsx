import React from "react";
import { Truck } from "lucide-react";
import { useBundleStore } from "../../store/bundleStore";
import { QuantityStepper } from "../QuantityStepper/QuantityStepper";
import { calculatePricing } from "../../utils/pricing";

function fmt(value: number) {
  return `$${value.toFixed(2)}`;
}

export const ReviewPanel: React.FC = () => {
  const {
    products,
    quantities,
    selectedVariant,
    pricing,
    incrementQuantity,
    decrementQuantity,
    saveConfiguration,
    resetConfiguration,
  } = useBundleStore();

  const prices = calculatePricing(
    products,
    quantities,
    selectedVariant,
    pricing,
  );

  const selectedItems: {
    product: (typeof products)[0];
    variantId: string;
    qty: number;
  }[] = [];

  products.forEach((product) => {
    const productQuantities = quantities[product.id] || {};
    Object.entries(productQuantities).forEach(([variantId, qty]) => {
      if (qty > 0) {
        selectedItems.push({ product, variantId, qty });
      }
    });
  });

  const cameras = selectedItems.filter((i) => i.product.category === "cameras");
  const sensors = selectedItems.filter((i) => i.product.category === "sensors");
  const accessories = selectedItems.filter(
    (i) => i.product.category === "protection",
  );
  const plans = selectedItems.filter((i) => i.product.category === "plans");

  const renderGroup = (label: string, items: typeof selectedItems) => {
    if (items.length === 0) return null;
    return (
      <div className="space-y-1.5">
        <div className="text-[9px] font-bold uppercase tracking-widest text-zinc-400 px-0.5">
          {label}
        </div>

        {items.map(({ product, variantId, qty }) => {
          const variant = product.variants?.find((v) => v.id === variantId);
          const price =
            variant?.price !== undefined ? variant.price : product.price;
          const isFree = product.price === 0;
          const isPlan = product.category === "plans";
          const displayImage = variant?.image || product.image;

          return (
            <div
              key={`${product.id}-${variantId}`}
              className="flex items-center gap-2 py-1"
            >
              <div className="w-9 h-9 flex-shrink-0 flex items-center justify-center rounded-lg bg-zinc-100 border border-zinc-200 overflow-hidden">
                {isPlan ? (
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#4E2FD2"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                ) : (
                  <img
                    src={displayImage}
                    alt={product.name}
                    className="max-h-7 max-w-7 object-contain"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="text-[11px] font-bold text-zinc-900 truncate leading-snug">
                  {product.name}
                </div>
                {variant && (
                  <div className="text-[9px] text-zinc-400 leading-none mt-0.5">
                    {variant.name}
                  </div>
                )}
              </div>

              <QuantityStepper
                quantity={qty}
                onIncrement={() => incrementQuantity(product.id, variantId)}
                onDecrement={() => decrementQuantity(product.id, variantId)}
                size="sm"
                ariaLabel={`${product.name} quantity`}
              />

              <div className="text-right min-w-[40px]">
                <div
                  className={`text-[11px] font-bold leading-none ${
                    isFree ? "text-emerald-600" : "text-zinc-900"
                  }`}
                >
                  {isFree ? "FREE" : fmt(price * qty)}
                </div>
                {isPlan && !isFree && (
                  <div className="text-[9px] text-zinc-400 leading-none mt-0.5">
                    /mo
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const hasSavings = prices.oneTimeSavings > 0;

  const handleCheckoutClick = async () => {
    resetConfiguration(
      `Order placed! Total: ${fmt(prices.totalOneTime)}. Your configuration has been reset.`,
    );
  };

  return (
    <div
      id="review-panel"
      className="bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-sm flex flex-col"
    >
      <div className="px-4 pt-4 pb-3 border-b border-zinc-100">
        <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-0.5">
          Review
        </div>
        <h2 className="text-sm font-extrabold text-zinc-950 leading-tight m-0">
          Your security system
        </h2>
        <p className="text-[10px] text-zinc-500 mt-0.5 leading-relaxed">
          Review your personalised protection system.
        </p>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3 custom-scrollbar divide-y divide-zinc-100">
        {selectedItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="w-10 h-10 rounded-full bg-[#4E2FD2]/10 flex items-center justify-center mb-2">
              <svg
                width="18"
                height="18"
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
            <p className="text-xs font-semibold text-zinc-600">
              Your system is empty
            </p>
            <p className="text-[10px] text-zinc-400 mt-1 max-w-[180px]">
              Add products from the steps on the left.
            </p>
          </div>
        ) : (
          <>
            {cameras.length > 0 && (
              <div className="pt-2">{renderGroup("Cameras", cameras)}</div>
            )}
            {sensors.length > 0 && (
              <div className="pt-2">{renderGroup("Sensors", sensors)}</div>
            )}
            {accessories.length > 0 && (
              <div className="pt-2">
                {renderGroup("Accessories", accessories)}
              </div>
            )}
            {plans.length > 0 && (
              <div className="pt-2">{renderGroup("Plan", plans)}</div>
            )}
          </>
        )}
      </div>

      {selectedItems.length > 0 && (
        <div className="px-4 py-2 border-t border-zinc-100 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Truck className="w-3.5 h-3.5 text-zinc-400" />
            <span className="text-[11px] text-zinc-600 font-medium">
              Fast Shipping
            </span>
          </div>
          <span
            className={`text-[11px] font-bold rounded-full px-2 py-0.5 ${
              prices.isShippingFree
                ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                : "text-zinc-900"
            }`}
          >
            {prices.isShippingFree ? "FREE" : fmt(prices.shipping)}
          </span>
        </div>
      )}

      <div className="px-4 pb-4 pt-3 border-t border-zinc-100 space-y-2.5">
        <div className="relative flex items-start gap-3 p-3 bg-violet-50 border border-violet-100 rounded-xl overflow-visible">
          <div className="flex-1">
            <div className="text-[11px] font-extrabold text-zinc-950">
              30-day hassle-free returns
            </div>
            <div className="text-[9px] text-zinc-500 leading-normal mt-0.5">
              If you're not totally in love with the product, we will refund you
              100%.
            </div>
          </div>
          <img
            src="/images/badge.png"
            alt="100% Wyze satisfaction guarantee"
            className="w-16 h-16 flex-shrink-0 object-contain "
          />
        </div>

        {hasSavings && (
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-zinc-500">You save</span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-bold border border-emerald-100">
              {Math.round(
                (prices.oneTimeSavings / prices.oneTimeOriginalTotal) * 100,
              )}
              % Off —{" "}
              <span className="line-through text-zinc-400 font-normal">
                {fmt(prices.oneTimeOriginalTotal)}
              </span>
            </span>
          </div>
        )}

        <div className="flex items-end justify-between">
          <div className="flex flex-col">
            {hasSavings && (
              <span className="text-[10px] text-zinc-400 line-through leading-none">
                {fmt(prices.oneTimeOriginalTotal + (prices.shipping || 0))}
              </span>
            )}
            <span className="text-2xl font-black text-zinc-950 leading-none">
              {fmt(prices.totalOneTime)}
            </span>
          </div>
          {prices.monthlySubtotal > 0 && (
            <span className="text-[11px] text-[#4E2FD2] font-semibold">
              + {fmt(prices.monthlySubtotal)}/mo
            </span>
          )}
        </div>

        {prices.totalOneTime > 0 && (
          <div className="text-[9px] text-zinc-400">
            Or{" "}
            <span className="font-semibold text-zinc-600">
              {fmt(prices.monthlyInstallment)}/mo
            </span>{" "}
            for 12 months at 0% APR
          </div>
        )}

        {hasSavings && (
          <div className="text-[10px] font-semibold text-[#4E2FD2] text-center bg-violet-50 py-1.5 px-2 rounded-lg">
            You're saving {fmt(prices.oneTimeSavings)} on this bundle!
          </div>
        )}

        <button
          type="button"
          disabled={selectedItems.length === 0}
          onClick={() => handleCheckoutClick()}
          className="w-full py-2.5 rounded-xl bg-[#4E2FD2] hover:bg-[#3d24a8] disabled:bg-zinc-200 disabled:text-zinc-400 disabled:cursor-not-allowed text-white text-sm font-extrabold transition-all duration-200 hover:-translate-y-0.5 shadow-sm cursor-pointer"
        >
          Checkout
        </button>

        <div className="flex justify-center gap-4">
          <button
            type="button"
            onClick={saveConfiguration}
            className="text-[11px] text-zinc-500 hover:text-[#4E2FD2] underline underline-offset-2 font-medium cursor-pointer transition-colors"
          >
            Save for later
          </button>
          <button
            type="button"
            onClick={() => resetConfiguration()}
            className="text-[11px] text-red-500 hover:text-red-700 underline underline-offset-2 font-medium cursor-pointer transition-colors"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};
