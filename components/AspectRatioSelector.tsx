
import React from 'react';
import { AspectRatio } from '../constants';

interface AspectRatioOption {
  value: AspectRatio;
  label: string;
}

interface AspectRatioSelectorProps {
  value: AspectRatio;
  onChange: (value: AspectRatio) => void;
  options: AspectRatioOption[];
}

const AspectRatioSelector: React.FC<AspectRatioSelectorProps> = ({ value, onChange, options }) => {
  return (
    <select
      id="aspectRatio"
      value={value}
      onChange={(e) => onChange(e.target.value as AspectRatio)}
      className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};

export default AspectRatioSelector;
