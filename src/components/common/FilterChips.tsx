import React from 'react';

export interface FilterOption<T extends string = string> {
  id: T;
  label: string;
  count?: number;
  icon?: React.ReactNode;
}

interface FilterChipsProps<T extends string = string> {
  options: FilterOption<T>[];
  selected: T;
  onSelect: (id: T) => void;
  className?: string;
}

export function FilterChips<T extends string = string>({
  options,
  selected,
  onSelect,
  className = ''
}: FilterChipsProps<T>) {
  return (
    <div className={`flex items-center gap-2 overflow-x-auto no-scrollbar py-1 ${className}`}>
      {options.map((opt) => {
        const isActive = selected === opt.id;
        return (
          <button
            key={opt.id}
            onClick={() => onSelect(opt.id)}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200 whitespace-nowrap cursor-pointer ${
              isActive
                ? 'bg-amber-600 text-stone-950 shadow-md shadow-amber-950/30 font-bold border border-amber-500'
                : 'bg-stone-900/90 text-stone-400 border border-stone-800 hover:border-stone-700 hover:text-stone-200'
            }`}
          >
            {opt.icon && <span>{opt.icon}</span>}
            <span>{opt.label}</span>
            {opt.count !== undefined && (
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  isActive ? 'bg-stone-950/20 text-stone-950 font-black' : 'bg-stone-800 text-stone-400'
                }`}
              >
                {opt.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
