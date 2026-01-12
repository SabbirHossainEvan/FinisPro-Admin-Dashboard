import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Button } from './Button';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  className?: string;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '5xl' | '6xl';
}

export function Modal({
  isOpen,
  onClose,
  title,
  children,
  className,
  maxWidth = 'md'
}: ModalProps) {
  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const maxWidthClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl',
    '5xl': 'max-w-5xl',
    '6xl': 'max-w-6xl'
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#020617]/70 backdrop-blur-sm p-4 md:p-8 animate-in fade-in duration-300">
      <div className={cn(
        'relative w-full rounded-[24px] bg-white shadow-[0_32px_96px_-16px_rgba(0,0,0,0.3)] border border-gray-100 transition-all overflow-hidden animate-in zoom-in-95 duration-200',
        maxWidthClasses[maxWidth],
        className
      )}>
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4 bg-white shrink-0">
          <h3 className="text-lg font-black text-gray-900 uppercase tracking-tight">{title}</h3>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="h-9 w-9 rounded-full text-gray-400 hover:text-[#1D4F6D] hover:bg-blue-50/50 transition-all"
          >
            <X className="h-5 w-5" />
            <span className="sr-only">Close</span>
          </Button>
        </div>

        {/* Content */}
        <div className="max-h-[80vh] overflow-y-auto custom-scrollbar">
          <div className="p-6 md:p-8">{children}</div>
        </div>
      </div>
    </div>
  );
}