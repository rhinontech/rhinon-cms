'use client';

import { Check, ChevronDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface CustomSelectProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  placeholder?: string;
  required?: boolean;
}

export function CustomSelect({
  id,
  value,
  onChange,
  options,
  placeholder = 'Select an option',
  required = false,
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectedOption = options.find((o) => o.value === value);

  return (
    <div ref={containerRef} className="relative">
      {required && (
        <input
          type="text"
          name={id}
          value={value}
          onChange={() => {}}
          required
          tabIndex={-1}
          aria-hidden="true"
          className="sr-only"
        />
      )}

      <button
        id={id}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`w-full px-3.5 py-2.5 bg-white border rounded-xl text-sm flex items-center justify-between gap-2 transition-all cursor-pointer text-left ${
          open
            ? 'border-[#002C70] ring-2 ring-[#002C70]/15'
            : 'border-gray-200 hover:border-gray-300'
        }`}
      >
        <span className={selectedOption ? 'text-[#0B0F19] font-medium' : 'text-gray-400'}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          className={`w-5 h-5 text-[#6B7891] shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180 text-[#002C70]' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute z-50 mt-1.5 w-full bg-white border border-gray-200 rounded-xl shadow-xl py-1.5 max-h-56 overflow-y-auto"
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <li
                key={opt.value}
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`px-3.5 py-2 text-sm flex items-center justify-between cursor-pointer transition-colors ${
                  isSelected
                    ? 'bg-[#F2F5FC] text-[#002C70] font-semibold'
                    : 'text-[#0B0F19] hover:bg-gray-50'
                }`}
              >
                <span>{opt.label}</span>
                {isSelected && <Check className="w-5 h-5 text-[#002C70] shrink-0" />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
