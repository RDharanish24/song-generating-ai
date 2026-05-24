'use client';

import { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import type { OccasionOption, SongFormData } from '@/types';

const OCCASION_OPTIONS: OccasionOption[] = [
  { value: 'birthday', label: 'Birthday', emoji: '🎂' },
  { value: 'anniversary', label: 'Anniversary', emoji: '💖' },
  { value: 'apology', label: 'Apology', emoji: '🥺' },
  { value: 'just-because', label: 'Just Because', emoji: '✨' },
  { value: 'other', label: 'Other', emoji: '🎁' },
];

interface CustomDropdownProps {
  value: SongFormData['occasion'];
  onChange: (occasion: SongFormData['occasion']) => void;
  disabled?: boolean;
}

export default function CustomDropdown({ value, onChange, disabled }: CustomDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedOption = OCCASION_OPTIONS.find((o) => o.value === value) || OCCASION_OPTIONS[0];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-gray-200 tracking-wide">
        Occasion
      </label>
      <div ref={dropdownRef} className="relative">
        {/* Trigger button */}
        <button
          type="button"
          disabled={disabled}
          onClick={() => setIsOpen(!isOpen)}
          className={`
            w-full flex items-center justify-between px-4 py-3.5
            bg-slate-800/80 border-2 rounded-xl font-medium text-white
            transition-all duration-300 cursor-pointer
            ${isOpen ? 'border-purple-500/70 ring-2 ring-purple-500/20' : 'border-slate-700/60 hover:border-slate-600'}
            ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
          `}
        >
          <div className="flex items-center gap-3">
            <span className="text-xl">{selectedOption.emoji}</span>
            <span className="text-sm">{selectedOption.label}</span>
          </div>
          <ChevronDown
            className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
          />
        </button>

        {/* Dropdown menu */}
        {isOpen && (
          <div className="absolute z-50 w-full mt-2 py-2 glass-strong rounded-xl shadow-2xl shadow-black/50 animate-slide-up overflow-hidden">
            {OCCASION_OPTIONS.map((option) => {
              const isSelected = option.value === value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    onChange(option.value);
                    setIsOpen(false);
                  }}
                  className={`
                    w-full flex items-center gap-3 px-4 py-3
                    transition-all duration-200 text-left
                    ${isSelected
                      ? 'bg-purple-500/15 text-white'
                      : 'text-gray-300 hover:bg-slate-700/50 hover:text-white'
                    }
                  `}
                >
                  <span className="text-xl">{option.emoji}</span>
                  <span className="text-sm font-medium">{option.label}</span>
                  {isSelected && (
                    <div className="ml-auto">
                      <div className="w-2 h-2 rounded-full bg-purple-400" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
