import React, { useEffect } from 'react';
import { X, Check } from 'lucide-react';
import type { Product } from '../../types/bundle';

interface LearnMoreModalProps {
  product: Product | null;
  onClose: () => void;
}

export const LearnMoreModal: React.FC<LearnMoreModalProps> = ({ product, onClose }) => {
  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const price = product.price;
  const compareAt = product.compareAtPrice;
  const isFree = price === 0;
  const isPlan = product.category === 'plans';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="relative w-full max-w-lg bg-white border border-zinc-200 rounded-2xl shadow-2xl overflow-hidden max-h-[88vh] flex flex-col scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-100">
          <div>
            {product.badge && (
              <span className="inline-block mb-1 px-2 py-0.5 text-[10px] font-bold rounded-full bg-[#4E2FD2] text-white">
                {product.badge}
              </span>
            )}
            <h3 id="modal-title" className="text-base font-extrabold text-zinc-950 leading-tight m-0">
              {product.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="flex items-center gap-4 px-5 py-4 border-b border-zinc-100">
            <div className="w-24 h-24 flex-shrink-0 flex items-center justify-center rounded-xl bg-zinc-50 border border-zinc-100 overflow-hidden">
              {isPlan ? (
                <div className="flex flex-col items-center justify-center text-center">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4E2FD2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
              ) : (
                <img
                  src={product.image}
                  alt={product.name}
                  className="max-h-20 max-w-20 object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
              )}
            </div>

            <div>
              <p className="text-xs text-zinc-500 leading-relaxed mb-2">
                {product.description}
              </p>
              <div className="flex items-baseline gap-2">
                <span className={`text-lg font-black ${isFree ? 'text-emerald-600' : 'text-zinc-950'}`}>
                  {isFree ? 'FREE' : `$${price.toFixed(2)}`}
                  {isPlan && !isFree && (
                    <span className="text-xs font-normal text-zinc-400 ml-0.5">/mo</span>
                  )}
                </span>
                {compareAt != null && compareAt > price && (
                  <span className="text-sm text-zinc-400 line-through">
                    ${compareAt.toFixed(2)}
                  </span>
                )}
              </div>
            </div>
          </div>

          {product.features && product.features.length > 0 && (
            <div className="px-5 py-4 border-b border-zinc-100">
              <h5 className="text-xs font-bold text-zinc-900 mb-3">Key Features</h5>
              <ul className="space-y-2">
                {product.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-zinc-600">
                    <span className="w-4 h-4 flex-shrink-0 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center mt-0.5">
                      <Check className="w-2.5 h-2.5 text-emerald-600 stroke-[3]" />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {product.specs && Object.keys(product.specs).length > 0 && (
            <div className="px-5 py-4">
              <h5 className="text-xs font-bold text-zinc-900 mb-3">Specifications</h5>
              <div className="rounded-xl border border-zinc-100 overflow-hidden divide-y divide-zinc-100">
                {Object.entries(product.specs).map(([key, val]) => (
                  <div key={key} className="flex items-center justify-between px-3 py-2 bg-zinc-50 text-xs">
                    <span className="text-zinc-500 font-medium">{key}</span>
                    <span className="text-zinc-800 font-semibold text-right max-w-[55%]">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="px-5 py-3.5 border-t border-zinc-100 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-[#4E2FD2] hover:bg-[#3d24a8] text-white text-sm font-bold rounded-full shadow-sm transition-all cursor-pointer"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};
