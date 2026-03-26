import React from 'react';
import { Check } from 'lucide-react';
import { cn } from '../../lib/utils';

const CAREERS = [
  'Ingeniería de Sistemas',
  'Ingeniería Civil',
  'Ingeniería Industrial',
  'Ingeniería Comercial',
  'Ingeniería Mecatrónica',
  'Ingeniería Petrolera',
  'Ingeniería Ambiental',
  'Ingeniería Electrónica'
];

interface CareerSelectorProps {
  selected: string[];
  onChange: (careers: string[]) => void;
}

export const CareerSelector = ({ selected, onChange }: CareerSelectorProps) => {
  const toggleCareer = (career: string) => {
    if (selected.includes(career)) {
      onChange(selected.filter(c => c !== career));
    } else {
      onChange([...selected, career]);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {CAREERS.map((career) => (
        <button
          key={career}
          type="button"
          onClick={() => toggleCareer(career)}
          className={cn(
            "flex items-center justify-between p-4 rounded-2xl border-2 transition-all text-left font-bold",
            selected.includes(career)
              ? "border-emi-gold bg-emi-gold/10 text-emi-navy shadow-lg shadow-emi-gold/10"
              : "border-gray-100 bg-gray-50 text-gray-400 hover:border-gray-200"
          )}
        >
          <span className="text-sm uppercase tracking-tight">{career}</span>
          {selected.includes(career) && (
            <div className="w-6 h-6 bg-emi-gold rounded-full flex items-center justify-center">
              <Check size={14} className="text-emi-navy" />
            </div>
          )}
        </button>
      ))}
    </div>
  );
};
