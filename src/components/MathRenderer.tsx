import React, { useMemo } from 'react';
import katex from 'katex';
import { FormulaSymbolItem } from '../types/courseTypes';

interface MathRendererProps {
  math: string;
  display?: boolean;
  className?: string;
  label?: string;
  description?: string;
  symbols?: FormulaSymbolItem[];
}

export const MathRenderer: React.FC<MathRendererProps> = ({
  math,
  display = false,
  className = '',
  label,
  description,
  symbols,
}) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(math.trim(), {
        displayMode: display,
        throwOnError: false,
        trust: true,
      });
    } catch {
      return math;
    }
  }, [math, display]);

  if (display) {
    return (
      <div className={`w-full my-2 py-1.5 px-1 overflow-hidden ${className}`}>
        {label && (
          <div className="flex items-center justify-center gap-2 mb-1.5 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300">
            <span className="font-mono bg-slate-100 dark:bg-slate-800/80 px-2.5 py-1 rounded text-slate-700 dark:text-slate-200">
              {label}
            </span>
          </div>
        )}
        <div className="math-responsive">
          <div
            className="katex-display-inner text-slate-900 dark:text-slate-100 tracking-normal text-center select-all"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </div>
        {description && (
          <p className="mt-1.5 text-center text-sm sm:text-base text-slate-700 dark:text-slate-300 italic max-w-4xl mx-auto leading-snug">
            {description}
          </p>
        )}
        {symbols && symbols.length > 0 && (
          <div className="mt-3 pt-3 border-t border-slate-200/70 dark:border-slate-800/70 max-w-5xl mx-auto">
            <div className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300 mb-2 text-center">
              Parameter &amp; Variable Definitions
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {symbols.map((item, idx) => {
                let symbolHtml = item.symbol;
                try {
                  const cleaned = item.symbol.replace(/^\$|\$$/g, '');
                  symbolHtml = katex.renderToString(cleaned, {
                    displayMode: false,
                    throwOnError: false,
                  });
                } catch {
                  symbolHtml = item.symbol;
                }
                return (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-2.5 rounded-lg bg-slate-50/90 dark:bg-slate-900/50 border border-slate-200/70 dark:border-slate-800/60 text-sm text-slate-700 dark:text-slate-300"
                  >
                    <div
                      className="text-base text-indigo-600 dark:text-cyan-400 font-bold shrink-0 min-w-[42px] text-center mt-0.5"
                      dangerouslySetInnerHTML={{ __html: symbolHtml }}
                    />
                    <div className="flex-1 min-w-0 leading-snug">
                      <div className="flex items-baseline gap-1.5 flex-wrap">
                        <span className="font-semibold text-slate-900 dark:text-slate-100">
                          {item.name}
                        </span>
                        {item.unit && (
                          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                            [{item.unit}]
                          </span>
                        )}
                      </div>
                      {item.description && (
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5 leading-snug">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <span
      className={`katex-inline inline-flex items-baseline mx-0.5 align-baseline text-inherit font-normal ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};
