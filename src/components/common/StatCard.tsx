import React from 'react';

interface StatCardProps {
  label: string;
  value: string | number;
  unit?: string;
  icon?: React.ReactNode;
  trend?: string;
  trendPositive?: boolean;
  className?: string;
  subtitle?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  unit,
  icon,
  trend,
  trendPositive = true,
  className = '',
  subtitle
}) => {
  return (
    <div
      className={`glass-panel rounded-2xl p-4 sm:p-5 flex flex-col justify-between relative overflow-hidden transition-all duration-300 hover:border-stone-700/80 hover:shadow-lg ${className}`}
    >
      <div className="flex items-center justify-between gap-3 mb-2">
        <span className="text-xs font-semibold text-stone-400 uppercase tracking-wider font-display">
          {label}
        </span>
        {icon && (
          <div className="p-2 rounded-xl bg-amber-600/15 text-amber-500 border border-amber-600/30">
            {icon}
          </div>
        )}
      </div>

      <div>
        <div className="flex items-baseline gap-1.5">
          <span className="text-2xl sm:text-3xl font-extrabold text-stone-100 font-display tracking-tight">
            {value}
          </span>
          {unit && <span className="text-sm font-medium text-stone-400">{unit}</span>}
        </div>

        {subtitle && <p className="text-xs text-stone-400 mt-1">{subtitle}</p>}

        {trend && (
          <div
            className={`mt-2 inline-flex items-center gap-1 text-xs font-medium ${
              trendPositive ? 'text-amber-400' : 'text-rose-400'
            }`}
          >
            <span>{trendPositive ? '↑' : '↓'}</span>
            <span>{trend}</span>
          </div>
        )}
      </div>
    </div>
  );
};
