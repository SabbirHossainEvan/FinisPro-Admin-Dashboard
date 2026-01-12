import React, { useEffect, useState, useRef } from 'react';
import { cn } from '../../lib/utils';

interface DropdownItem {
  label: string;
  icon?: React.ElementType;
  onClick: () => void;
  variant?: 'default' | 'destructive';
  isActive?: boolean;
}

interface DropdownProps {
  trigger: React.ReactNode;
  items: DropdownItem[];
  align?: 'left' | 'right';
  className?: string;
}

export function Dropdown({
  trigger,
  items,
  align = 'right',
  className
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <div onClick={() => setIsOpen(!isOpen)} className="cursor-pointer">{trigger}</div>

      {isOpen && (
        <div className={cn(
          'absolute z-50 mt-2 w-52 rounded-2xl bg-white shadow-[0_12px_40px_-8px_rgba(0,0,0,0.15)] border border-gray-100 overflow-hidden animate-in fade-in zoom-in-95 duration-200',
          align === 'right' ? 'right-0' : 'left-0',
          className
        )}>
          <div className="p-1 px-1.5 flex flex-col gap-0.5">
            {items.map((item, index) => (
              <button
                key={index}
                onClick={() => {
                  item.onClick();
                  setIsOpen(false);
                }}
                className={cn(
                  'flex w-full items-center px-4 py-2.5 text-[11px] font-bold transition-all relative group rounded-lg',
                  item.isActive ? "bg-blue-50 text-[#1D4F6D]" : "text-gray-400 hover:bg-gray-50 hover:text-[#1D4F6D]",
                  item.variant === 'destructive' && 'text-red-500 hover:text-red-600 hover:bg-red-50'
                )}
              >
                {/* Brand Navy Selection Indicator */}
                <div className={cn(
                  "absolute left-0 top-1/2 -translate-y-1/2 w-1 bg-[#1D4F6D] rounded-r-full transition-all",
                  item.isActive ? "h-4" : "h-0 group-hover:h-4"
                )} />
                {item.icon && <item.icon className="mr-3 h-3.5 w-3.5" />}
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}