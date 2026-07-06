import type { Product, PricingSettings } from "../types/bundle";

export interface PricingBreakdown {
  oneTimeSubtotal: number;
  oneTimeOriginalTotal: number;
  oneTimeSavings: number;
  monthlySubtotal: number;
  shipping: number;
  freeShippingRemaining: number;
  isShippingFree: boolean;
  totalOneTime: number;
  monthlyInstallment: number;
}

export const calculatePricing = (
  products: Product[],
  quantities: Record<string, Record<string, number>>,
  _selectedVariant: Record<string, string>,
  pricingSettings: PricingSettings,
): PricingBreakdown => {
  let oneTimeSubtotal = 0;
  let oneTimeOriginalTotal = 0;
  let monthlySubtotal = 0;

  products.forEach((product) => {
    const productQuantities = quantities[product.id] || {};

    if (product.variants && product.variants.length > 0) {
      product.variants.forEach((variant) => {
        const qty = productQuantities[variant.id] || 0;
        if (qty > 0) {
          const price =
            variant.price !== undefined ? variant.price : product.price;

          const compareAtPrice =
            variant.compareAtPrice !== undefined
              ? variant.compareAtPrice
              : product.compareAtPrice != null
                ? product.compareAtPrice
                : price;

          if (product.category === "plans") {
            monthlySubtotal += price * qty;
          } else {
            oneTimeSubtotal += price * qty;
            oneTimeOriginalTotal += (compareAtPrice ?? price) * qty;
          }
        }
      });
    } else {
      const qty = productQuantities["default"] || 0;
      if (qty > 0) {
        const price = product.price;
        const compareAtPrice =
          product.compareAtPrice != null ? product.compareAtPrice : price;

        if (product.category === "plans") {
          monthlySubtotal += price * qty;
        } else {
          oneTimeSubtotal += price * qty;
          oneTimeOriginalTotal += compareAtPrice * qty;
        }
      }
    }
  });

  const isShippingFree =
    oneTimeSubtotal === 0 ||
    oneTimeSubtotal >= pricingSettings.freeShippingThreshold;
  const shipping = isShippingFree ? 0 : pricingSettings.shippingCost;
  const freeShippingRemaining = Math.max(
    0,
    pricingSettings.freeShippingThreshold - oneTimeSubtotal,
  );

  const oneTimeSavings = Math.max(0, oneTimeOriginalTotal - oneTimeSubtotal);
  const totalOneTime = oneTimeSubtotal + shipping;
  const monthlyInstallment = totalOneTime / pricingSettings.financingRate;

  return {
    oneTimeSubtotal,
    oneTimeOriginalTotal,
    oneTimeSavings,
    monthlySubtotal,
    shipping,
    freeShippingRemaining,
    isShippingFree,
    totalOneTime,
    monthlyInstallment,
  };
};

export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
};
