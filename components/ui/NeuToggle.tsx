'use client';

interface NeuToggleOption<T extends string> {
  value: T;
  label: string;
  badge?: string;
}

interface NeuToggleProps<T extends string> {
  value: T;
  onChange: (value: T) => void;
  options: [NeuToggleOption<T>, NeuToggleOption<T>];
  ariaLabel: string;
  name: string;
}

export function NeuToggle<T extends string>({
  value,
  onChange,
  options,
  ariaLabel,
  name,
}: NeuToggleProps<T>) {
  const selectedIndex = Math.max(
    0,
    options.findIndex((opt) => opt.value === value)
  );

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className="neu-inset relative grid w-full sm:w-auto grid-cols-2 items-center p-1"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-0.25rem)] rounded-[4px] border border-[var(--line-strong)] bg-[var(--surface)] shadow-xs transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
        style={{ transform: `translateX(${selectedIndex * 100}%)` }}
      />

      {options.map((opt) => {
        const selected = value === opt.value;
        return (
          <label key={opt.value} className="relative z-10 cursor-pointer select-none">
            <input
              type="radio"
              name={name}
              value={opt.value}
              checked={selected}
              onChange={() => onChange(opt.value)}
              className="sr-only appearance-none"
            />
            <span
              className={`flex min-h-[40px] items-center justify-center gap-2 whitespace-nowrap rounded-[4px] px-3.5 sm:px-4 py-1.5 text-sm font-semibold transition-colors duration-150 ${
                selected ? 'text-[var(--ink)]' : 'text-[var(--muted)] hover:text-[var(--ink-2)]'
              }`}
            >
              <span>{opt.label}</span>
              {opt.badge && (
                <span className="whitespace-nowrap rounded-[4px] bg-[var(--primary-soft)] px-2 py-0.5 font-mono-num text-[10.5px] font-medium text-[var(--primary)]">
                  {opt.badge}
                </span>
              )}
            </span>
          </label>
        );
      })}
    </div>
  );
}
