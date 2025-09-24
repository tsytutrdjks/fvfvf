import React from 'react';
import { DivideIcon as LucideIcon, ChevronDown } from 'lucide-react';

interface Option {
  value: string;
  label: string;
}

interface FilterSelectProps {
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  icon: LucideIcon;
}

export const FilterSelect: React.FC<FilterSelectProps> = ({
  options,
  value,
  onChange,
  placeholder,
  icon: Icon
}) => {
  return (
    <div className="relative">
      <div className="flex items-center gap-2 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-gray-800">
        <Icon className="w-5 h-5 text-gray-400" />
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="border-none focus:outline-none bg-transparent appearance-none pr-6 text-gray-900 dark:text-white"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value} className="bg-white dark:bg-gray-800">
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown className="w-4 h-4 text-gray-400 absolute left-2 pointer-events-none" />
      </div>
    </div>
  );
};