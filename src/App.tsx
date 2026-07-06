import { useEffect } from "react";
import { CheckCircle, Info } from "lucide-react";
import { useBundleStore } from "./store/bundleStore";
import { AccordionStep } from "./components/Accordion/Accordion";
import { ReviewPanel } from "./components/ReviewPanel/ReviewPanel";
import { LearnMoreModal } from "./components/ui/LearnMoreModal";
import bundleData from "./data/bundle.json";
import type { BundleData } from "./types/bundle";

function App() {
  const {
    categories,
    initializeState,
    toastMessage,
    showToast,
    closeToast,
    activeModalProduct,
    setActiveModalProduct,
  } = useBundleStore();

  useEffect(() => {
    initializeState(bundleData as BundleData);
  }, [initializeState]);

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => {
        closeToast();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [showToast, closeToast]);

  return (
    <div className="min-h-screen bg-[#f5f5f7] font-sans antialiased text-zinc-800">
      <header className="bg-white border-b border-zinc-200 sticky top-0 z-40">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#4E2FD2] flex items-center justify-center">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <span className="text-sm font-bold text-zinc-900 tracking-tight">
              SentryShield<span className="text-[#4E2FD2]">™</span>
            </span>
          </div>

          <nav className="hidden sm:flex items-center gap-1.5 text-xs text-zinc-500">
            <span>Home</span>
            <span className="text-zinc-300">/</span>
            <span className="text-[#4E2FD2] font-semibold">
              Security Builder
            </span>
          </nav>
        </div>
      </header>

      <div className="bg-white border-b border-zinc-100">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-5">
          <h1 className="text-2xl font-extrabold text-zinc-950 tracking-tight m-0">
            Let's get started!
          </h1>
          <p className="text-sm text-zinc-500 mt-1">
            Configure your home security system step by step.
          </p>
        </div>
      </div>

      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 py-6">
        <div className="flex gap-6 items-start">
          <div className="flex-1 min-w-0 space-y-3">
            {categories.map((category) => {
              const nextCategory = categories[category.step] || null;
              return (
                <AccordionStep
                  key={category.id}
                  category={category}
                  nextCategory={nextCategory}
                />
              );
            })}
          </div>

          <div className="hidden md:block w-[340px] lg:w-[380px] flex-shrink-0 sticky top-[72px] self-start max-h-[calc(100vh-88px)] overflow-y-auto">
            <ReviewPanel />
          </div>
        </div>

        <div className="md:hidden mt-6">
          <ReviewPanel />
        </div>
      </main>

      {activeModalProduct && (
        <LearnMoreModal
          product={activeModalProduct}
          onClose={() => setActiveModalProduct(null)}
        />
      )}

      {showToast && toastMessage && (
        <div
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl bg-zinc-950 text-white shadow-2xl border border-zinc-800 animate-slide-up max-w-xs"
          role="alert"
        >
          {toastMessage.includes("successfully") ? (
            <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          ) : toastMessage.includes("reset") ? (
            <Info className="w-4 h-4 text-[#7c6cee] flex-shrink-0" />
          ) : (
            <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          )}
          <span className="text-xs font-semibold flex-1">{toastMessage}</span>
          <button
            type="button"
            onClick={closeToast}
            className="text-xs text-zinc-500 hover:text-zinc-300 cursor-pointer ml-1"
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
