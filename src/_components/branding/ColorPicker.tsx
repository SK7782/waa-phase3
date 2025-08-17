// ========================================
// File: src/_components/branding/ColorPicker.tsx
// ========================================

'use client';

import { useState } from 'react';

interface ColorPickerProps {
  label: string;
  value: string;
  onChange: (color: string) => void;
}

export function ColorPicker({ label, value, onChange }: ColorPickerProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full h-12 rounded-md border-2 border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          style={{ backgroundColor: value }}
          aria-label={`${label} color picker`}
        />
        {isOpen && (
          <div className="absolute top-full mt-2 z-10">
            <input
              type="color"
              value={value}
              onChange={(e) => {
                onChange(e.target.value);
                setIsOpen(false);
              }}
              className="w-48 h-48"
            />
          </div>
        )}
      </div>
      <p className="mt-1 text-xs text-gray-500">{value}</p>
    </div>
  );
}
