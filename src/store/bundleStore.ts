import { create } from "zustand";
import type { BuilderState, BundleData } from "../types/bundle";
import { loadConfig, saveConfig, clearConfig } from "../utils/persistence";

export const useBundleStore = create<BuilderState>((set, get) => ({
  products: [],
  categories: [],
  pricing: {
    shippingCost: 0,
    freeShippingThreshold: 0,
    financingRate: 12,
  },
  selectedVariant: {},
  quantities: {},
  expandedSteps: {
    1: true,
    2: false,
    3: false,
    4: false,
  },
  toastMessage: null,
  showToast: false,
  activeModalProduct: null,

  initializeState: (data: BundleData) => {
    const saved = loadConfig();

    const defaultSelectedVariants: Record<string, string> = {
      ...data.defaultSelections.selectedVariant,
    };
    data.products.forEach((p) => {
      if (
        p.variants &&
        p.variants.length > 0 &&
        !defaultSelectedVariants[p.id]
      ) {
        defaultSelectedVariants[p.id] = p.variants[0].id;
      }
    });

    if (saved) {
      const mergedVariants = {
        ...defaultSelectedVariants,
        ...saved.selectedVariant,
      };
      const mergedQty = { ...saved.quantities };
      data.products.forEach((p) => {
        if (p.isRequired) {
          const currentQty = mergedQty[p.id]?.["default"] || 0;
          if (currentQty === 0) {
            mergedQty[p.id] = { default: 1 };
          }
        }
      });

      set({
        products: data.products,
        categories: data.categories,
        pricing: data.pricing,
        quantities: mergedQty,
        selectedVariant: mergedVariants,
        expandedSteps: { 1: true, 2: false, 3: false, 4: false },
      });
    } else {
      const initialQuantities: Record<string, Record<string, number>> = {};

      data.products.forEach((p) => {
        initialQuantities[p.id] = {};
        if (p.variants && p.variants.length > 0) {
          p.variants.forEach((v) => {
            initialQuantities[p.id][v.id] = 0;
          });
        } else {
          initialQuantities[p.id]["default"] = 0;
        }
      });

      Object.entries(data.defaultSelections.quantities).forEach(
        ([prodId, varMap]) => {
          initialQuantities[prodId] = {
            ...(initialQuantities[prodId] || {}),
            ...varMap,
          };
        },
      );

      data.products.forEach((p) => {
        if (p.isRequired && (initialQuantities[p.id]?.["default"] || 0) === 0) {
          initialQuantities[p.id] = { default: 1 };
        }
      });

      set({
        products: data.products,
        categories: data.categories,
        pricing: data.pricing,
        quantities: initialQuantities,
        selectedVariant: defaultSelectedVariants,
        expandedSteps: { 1: true, 2: false, 3: false, 4: false },
      });
    }
  },

  setQuantity: (productId: string, variantId: string, qty: number) => {
    const state = get();
    const product = state.products.find((p) => p.id === productId);
    if (!product) return;

    const minQty = product.isRequired ? 1 : 0;
    const safeQty = Math.max(minQty, qty);

    const newQuantities = { ...state.quantities };

    if (product.category === "plans") {
      const planProducts = state.products.filter((p) => p.category === "plans");
      planProducts.forEach((p) => {
        newQuantities[p.id] = {};
        if (p.variants && p.variants.length > 0) {
          p.variants.forEach((v) => {
            newQuantities[p.id][v.id] = 0;
          });
        } else {
          newQuantities[p.id]["default"] = 0;
        }
      });
      const targetQty = safeQty > 0 ? 1 : 0;
      if (product.variants && product.variants.length > 0) {
        newQuantities[productId][variantId] = targetQty;
      } else {
        newQuantities[productId]["default"] = targetQty;
      }
    } else {
      newQuantities[productId] = {
        ...(newQuantities[productId] || {}),
        [variantId]: safeQty,
      };
    }

    set({ quantities: newQuantities });
  },

  incrementQuantity: (productId: string, variantId: string) => {
    const state = get();
    const currentQty =
      (state.quantities[productId] && state.quantities[productId][variantId]) ||
      0;
    state.setQuantity(productId, variantId, currentQty + 1);
  },

  decrementQuantity: (productId: string, variantId: string) => {
    const state = get();
    const currentQty =
      (state.quantities[productId] && state.quantities[productId][variantId]) ||
      0;
    state.setQuantity(productId, variantId, currentQty - 1);
  },

  setSelectedVariant: (productId: string, variantId: string) => {
    set((state) => ({
      selectedVariant: {
        ...state.selectedVariant,
        [productId]: variantId,
      },
    }));
  },

  toggleStep: (stepNumber: number) => {
    set((state) => ({
      expandedSteps: {
        ...state.expandedSteps,
        [stepNumber]: !state.expandedSteps[stepNumber],
      },
    }));
  },

  setStepExpanded: (stepNumber: number, expanded: boolean) => {
    set((state) => ({
      expandedSteps: {
        ...state.expandedSteps,
        [stepNumber]: expanded,
      },
    }));
  },

  saveConfiguration: () => {
    const state = get();
    saveConfig(state.quantities, state.selectedVariant);
    set({
      toastMessage: "Your security system configuration has been saved!",
      showToast: true,
    });
  },

  resetConfiguration: (message?: string) => {
    clearConfig();
    const state = get();

    const initialQuantities: Record<string, Record<string, number>> = {};
    state.products.forEach((p) => {
      initialQuantities[p.id] = {};
      if (p.variants && p.variants.length > 0) {
        p.variants.forEach((v) => {
          initialQuantities[p.id][v.id] = 0;
        });
      } else {
        initialQuantities[p.id]["default"] = p.isRequired ? 1 : 0;
      }
    });

    const defaultSelectedVariants: Record<string, string> = {};
    state.products.forEach((p) => {
      if (p.variants && p.variants.length > 0) {
        defaultSelectedVariants[p.id] = p.variants[0].id;
      }
    });

    set({
      quantities: initialQuantities,
      selectedVariant: defaultSelectedVariants,
      expandedSteps: { 1: true, 2: false, 3: false, 4: false },
      toastMessage: message ?? "Configuration reset.",
      showToast: true,
    });
  },

  closeToast: () => {
    set({ showToast: false, toastMessage: null });
  },

  setActiveModalProduct: (product) => {
    set({ activeModalProduct: product });
  },
}));
