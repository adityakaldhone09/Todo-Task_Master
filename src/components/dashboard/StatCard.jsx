import React from 'react';

export default function StatCard({
  title,
  value,
  subtitle = null,
  icon: Icon,
  colorScheme = 'blue',
  onClick = null,
}) {
  const schemes = {
    blue: {
      bg: 'bg-blue-50/80 dark:bg-blue-950/30',
      border: 'border-blue-100 dark:border-blue-900/30',
      text: 'text-blue-600 dark:text-blue-400',
    },
    emerald: {
      bg: 'bg-emerald-50/80 dark:bg-emerald-950/30',
      border: 'border-emerald-100 dark:border-emerald-900/30',
      text: 'text-emerald-600 dark:text-emerald-400',
    },
    amber: {
      bg: 'bg-amber-50/80 dark:bg-amber-950/30',
      border: 'border-amber-100 dark:border-amber-900/30',
      text: 'text-amber-600 dark:text-amber-400',
    },
    rose: {
      bg: 'bg-rose-50/80 dark:bg-rose-950/30',
      border: 'border-rose-100 dark:border-rose-900/30',
      text: 'text-rose-600 dark:text-rose-400',
    },
  };

  const current = schemes[colorScheme] || schemes.blue;

  const content = (
    <>
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          {title}
        </span>
        <div className={`p-2.5 rounded-xl ${current.bg} ${current.text}`}>
          <Icon className="w-4 h-4" />
        </div>
      </div>

      <div className="flex items-baseline justify-between gap-2">
        <span className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {value}
        </span>
        {subtitle && (
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium text-right">
            {subtitle}
          </span>
        )}
      </div>
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`w-full text-left bg-white dark:bg-dark-800 border ${current.border} hover:border-slate-300 dark:hover:border-slate-700 rounded-2xl p-5 shadow-subtle hover:shadow-card transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500`}
      >
        {content}
      </button>
    );
  }

  return (
    <div
      className={`bg-white dark:bg-dark-800 border ${current.border} rounded-2xl p-5 shadow-subtle`}
    >
      {content}
    </div>
  );
}
