export interface Variant {
  id: string;
  name: string;
  colorCode?: string;
  price?: number;
  compareAtPrice?: number;
  image?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: "cameras" | "plans" | "sensors" | "protection";
  image: string;
  price: number;
  compareAtPrice?: number | null;
  badge?: string | null;
  savePct?: number;
  learnMoreUrl?: string;
  isRequired?: boolean;
  features?: string[];
  specs?: Record<string, string>;
  variants?: Variant[];
}

export interface Category {
  id: "cameras" | "plans" | "sensors" | "protection";
  step: number;
  title: string;
  icon: string;
}

export interface PricingSettings {
  shippingCost: number;
  freeShippingThreshold: number;
  financingRate: number;
}

export interface BundleData {
  categories: Category[];
  products: Product[];
  pricing: PricingSettings;
  defaultSelections: {
    quantities: Record<string, Record<string, number>>;
    selectedVariant: Record<string, string>;
  };
}

export interface BuilderState {
  products: Product[];
  categories: Category[];
  pricing: PricingSettings;
  selectedVariant: Record<string, string>;
  quantities: Record<string, Record<string, number>>;
  expandedSteps: Record<number, boolean>;
  toastMessage: string | null;
  showToast: boolean;
  activeModalProduct: Product | null;

  initializeState: (data: BundleData) => void;
  setQuantity: (productId: string, variantId: string, qty: number) => void;
  incrementQuantity: (productId: string, variantId: string) => void;
  decrementQuantity: (productId: string, variantId: string) => void;
  setSelectedVariant: (productId: string, variantId: string) => void;
  toggleStep: (stepNumber: number) => void;
  setStepExpanded: (stepNumber: number, expanded: boolean) => void;
  saveConfiguration: () => void;
  resetConfiguration: (message?: string) => void;
  closeToast: () => void;
  setActiveModalProduct: (product: Product | null) => void;
}
