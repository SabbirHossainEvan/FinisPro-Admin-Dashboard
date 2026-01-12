import React, { useState, useRef, useEffect, forwardRef } from 'react';
import { cn } from '../../lib/utils';
import { ChevronDown } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps {
  options: SelectOption[];
  value?: string;
  onChange?: (e: { target: { value: string, name?: string } }) => void;
  label?: string;
  error?: string;
  startIcon?: React.ReactNode;
  placeholder?: string;
  className?: string;
  name?: string;
  disabled?: boolean;
}

const Select = forwardRef<HTMLDivElement, SelectProps>(({
  className,
  options,
  value,
  onChange,
  label,
  error,
  startIcon,
  placeholder,
  name,
  disabled,
  ...props
}, ref) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find(o => o.value === value);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (optionValue: string) => {
    if (onChange) {
      onChange({ target: { value: optionValue, name } });
    }
    setIsOpen(false);
  };

  return (
    <div className={cn("w-full relative", className)} ref={containerRef}>
      {label && (
        <label className="mb-1.5 block text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">
          {label}
        </label>
      )}
      <div
        ref={ref}
        className={cn(
          "relative group flex h-11 w-full cursor-pointer items-center justify-between rounded-xl border border-gray-100 bg-gray-50/30 px-4 transition-all hover:bg-white hover:border-[#1D4F6D]/20 shadow-sm",
          isOpen && "ring-2 ring-blue-50/50 bg-white border-[#1D4F6D]/40",
          error && 'border-red-500 bg-red-50/10',
          disabled && "opacity-50 cursor-not-allowed pointer-events-none"
        )}
        onClick={() => !disabled && setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          {startIcon && (
            <div className={cn("text-gray-400 transition-colors group-hover:text-[#1D4F6D]", isOpen && "text-[#1D4F6D]")}>
              {startIcon}
            </div>
          )}
          <span className={cn("text-[12px] font-bold truncate", !selectedOption ? "text-gray-400" : "text-gray-900")}>
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </div>
        <ChevronDown className={cn("h-3.5 w-3.5 text-gray-400 transition-transform duration-300", isOpen && "rotate-180")} />
      </div>

      {isOpen && (
        <div className="absolute top-[calc(100%+6px)] left-0 z-[100] w-full bg-white rounded-2xl shadow-[0_12px_40px_-8px_rgba(0,0,0,0.15)] border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-top-1 duration-200">
          <div className="p-1 max-h-[220px] overflow-y-auto custom-scrollbar flex flex-col gap-0.5">
            {options.map((option) => (
              <button
                key={option.value}
                onClick={() => handleSelect(option.value)}
                className={cn(
                  "w-full flex items-center px-4 py-2.5 text-[11px] font-black transition-all relative group text-left uppercase tracking-tight rounded-lg",
                  value === option.value ? "bg-blue-50 text-[#1D4F6D]" : "text-gray-400 hover:bg-gray-50 hover:text-[#1D4F6D]"
                )}
              >
                {/* Brand Navy Selection Indicator */}
                <div className={cn(
                  "absolute left-0 top-1/2 -translate-y-1/2 w-1 bg-[#1D4F6D] rounded-r-full transition-all",
                  value === option.value ? "h-4" : "h-0 group-hover:h-4"
                )} />
                {option.label}
              </button>
            ))}
          </div>
        </div>
      )}
      {error && <p className="mt-1 text-[9px] font-black text-red-500 pl-1 uppercase tracking-widest">{error}</p>}
    </div>
  );
});
Select.displayName = 'Select';

export { Select };