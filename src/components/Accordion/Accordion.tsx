import React from "react";
import {
  Camera,
  ShieldCheck,
  Radio,
  PlusCircle,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import { useBundleStore } from "../../store/bundleStore";
import { ProductCard } from "../ProductCard/ProductCard";
import type { Category } from "../../types/bundle";

const iconMap = {
  Camera,
  ShieldCheck,
  Radio,
  PlusCircle,
};

interface AccordionStepProps {
  category: Category;
  nextCategory: Category | null;
}

export const AccordionStep: React.FC<AccordionStepProps> = ({
  category,
  nextCategory,
}) => {
  const { products, quantities, expandedSteps, toggleStep, setStepExpanded } =
    useBundleStore();

  const isExpanded = expandedSteps[category.step];
  const IconComponent = iconMap[category.icon] || Camera;

  const stepProducts = products.filter((p) => p.category === category.id);

  const selectedCount = stepProducts.filter((p) => {
    const productQuantities = quantities[p.id] || {};
    return Object.values(productQuantities).some((qty) => qty > 0);
  }).length;

  const handleNextStep = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (nextCategory) {
      setStepExpanded(category.step, false);
      setStepExpanded(nextCategory.step, true);
      const nextStepEl = document.getElementById(
        `step-header-${nextCategory.step}`,
      );
      if (nextStepEl) {
        setTimeout(() => {
          nextStepEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 50);
      }
    } else {
      const reviewEl = document.getElementById("review-panel");
      if (reviewEl) {
        reviewEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <div
      className={`rounded-xl bg-white border transition-all duration-200 overflow-hidden ${
        isExpanded
          ? "border-[#4E2FD2]/30 shadow-sm"
          : "border-zinc-200 shadow-none"
      }`}
    >
      <button
        type="button"
        id={`step-header-${category.step}`}
        onClick={() => toggleStep(category.step)}
        className="w-full flex items-center justify-between px-4 py-3.5 text-left cursor-pointer hover:bg-zinc-50 transition-colors"
        aria-expanded={isExpanded}
        aria-controls={`step-content-${category.step}`}
      >
        <div className="flex items-center gap-3">
          <div
            className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
              isExpanded
                ? "bg-[#4E2FD2] text-white"
                : "bg-zinc-100 text-zinc-500"
            }`}
          >
            <IconComponent className="w-4 h-4" />
          </div>

          <div>
            <div className="text-[9px] font-bold uppercase tracking-widest text-zinc-400 leading-none mb-0.5">
              Step {category.step} of 4
            </div>
            <h3
              className={`text-sm font-bold leading-tight ${
                isExpanded ? "text-zinc-950" : "text-zinc-700"
              }`}
            >
              {category.title}
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {selectedCount > 0 ? (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#4E2FD2] text-white">
              {selectedCount} selected
            </span>
          ) : (
            <span className="text-[11px] text-zinc-400 font-medium">
              None selected
            </span>
          )}

          <ChevronDown
            className={`w-4 h-4 text-zinc-400 transition-transform duration-300 ${
              isExpanded ? "rotate-180 text-[#4E2FD2]" : ""
            }`}
          />
        </div>
      </button>

      <div
        className={`accordion-content ${isExpanded ? "open" : ""}`}
        id={`step-content-${category.step}`}
        role="region"
        aria-labelledby={`step-header-${category.step}`}
      >
        <div className="accordion-inner">
          <div className="border-t border-zinc-100 px-4 pt-4 pb-5 space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
              {stepProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={handleNextStep}
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#4E2FD2] hover:bg-[#3d24a8] text-white text-sm font-bold rounded-full shadow-sm transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>
                  {nextCategory
                    ? `Next: ${nextCategory.title}`
                    : "Review Your System"}
                </span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
