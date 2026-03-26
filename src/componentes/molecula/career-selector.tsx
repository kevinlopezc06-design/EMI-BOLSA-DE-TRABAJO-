import React from 'react';
import { cn } from '../../lib/utils';
import { CARRERAS } from '../../constants';

interface CareerSelectorProps {
  selected: string[];
  onChange: (val: string[]) => void;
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
    <div className="space-y-3 p-4 bg-gray-50 rounded-2xl border border-gray-100">
      <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider">Carreras Destinadas (Seleccionar varias)</label>
      <div className="grid grid-cols-2 gap-2">
        {CARRERAS.map(career => (
          <button
            key={career}
            type="button"
            onClick={() => toggleCareer(career)}
            className={cn(
              "px-3 py-2 rounded-xl text-[9px] font-bold border transition-all text-left uppercase leading-tight",
              selected.includes(career) 
                ? "bg-emi-navy text-white border-emi-navy shadow-lg shadow-emi-navy/20" 
                : "bg-white text-gray-500 border-gray-100 hover:border-gray-200"
            )}
          >
            {career}
          </button>
        ))}
      </div>
    </div>
  );
};
