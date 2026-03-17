'use client';

import React from 'react';

interface SidebarProps {
  selectedYear: number;
  setSelectedYear: (year: number) => void;
  minPopulation: number;
  setMinPopulation: (pop: number) => void;
  minNO2: number;
  setMinNO2: (val: number) => void;
}

export default function Sidebar({ selectedYear, setSelectedYear, minPopulation, setMinPopulation, minNO2, setMinNO2 }: SidebarProps) {
  // The data spans from 2019 to 2024.
  const years = [2019, 2020, 2021, 2022, 2023, 2024];

  return (
    <div className="absolute top-6 left-6 z-40 w-80 bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6 shadow-2xl text-slate-200 flex flex-col gap-6 transform transition-all hover:bg-slate-900/90 duration-300">
      
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
          Satellite-derived NO₂
        </h1>
        <p className="text-sm text-slate-400 leading-relaxed">
          Interactive visualization of global annual Nitrogen Dioxide (NO₂) column densities.
        </p>
      </div>

      <div className="h-[1px] w-full bg-gradient-to-r from-slate-700/0 via-slate-700 to-slate-700/0" />

      {/* Legend */}
      <div className="flex flex-col gap-3">
        <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">
          City-averaged column densities (10<sup>15</sup>)
        </h3>
        <div className="flex flex-col gap-2">
          <div className="w-full h-3 rounded-full bg-gradient-to-r from-[#2166ac] via-[#ffffbf] to-[#b2182b]" />
          <div className="flex justify-between text-xs text-slate-400 font-medium">
            <span>0.0</span>
            <span>&ge; 10.0</span>
          </div>
        </div>
      </div>

      <div className="h-[1px] w-full bg-gradient-to-r from-slate-700/0 via-slate-700 to-slate-700/0" />

      {/* Data Controls */}
      <div className="flex flex-col gap-5">
        <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">
          Data Controls
        </h3>
        
        {/* Year Filter */}
        <div className="flex flex-col gap-2">
          <label htmlFor="year-select" className="text-xs font-medium text-slate-400">Select Year</label>
          <select 
            id="year-select"
            value={selectedYear} 
            onChange={(e) => setSelectedYear(Number(e.target.value))}
            className="bg-slate-800 border border-slate-700 text-slate-200 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 outline-none transition-colors hover:bg-slate-800/80 cursor-pointer"
          >
            {years.map((year) => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>

        {/* Population Filter */}
        <div className="flex flex-col gap-2">
          <label htmlFor="population-range" className="flex justify-between text-xs font-medium text-slate-400">
            <span>Minimum Population</span>
            <span className="text-blue-400">{minPopulation >= 1000000 ? `${(minPopulation/1000000).toFixed(1)}M` : `${minPopulation/1000}K`}</span>
          </label>
          <input 
            id="population-range" 
            type="range" 
            min="0" 
            max="10000000" 
            step="100000" 
            value={minPopulation} 
            onChange={(e) => setMinPopulation(Number(e.target.value))}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500" 
          />
          <div className="flex justify-between text-[10px] text-slate-500 mt-1">
            <span>0</span>
            <span>&gt;10M</span>
          </div>
        </div>

        {/* NO2 Column Density Filter */}
        <div className="flex flex-col gap-2">
          <label htmlFor="no2-range" className="flex justify-between text-xs font-medium text-slate-400">
            <span>Min NO₂ Density</span>
            <span className="text-blue-400">{minNO2.toFixed(1)}</span>
          </label>
          <input 
            id="no2-range" 
            type="range" 
            min="0" 
            max="10" 
            step="0.1" 
            value={minNO2} 
            onChange={(e) => setMinNO2(Number(e.target.value))}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500" 
          />
          <div className="flex justify-between text-[10px] text-slate-500 mt-1">
            <span>0.0</span>
            <span>10.0+</span>
          </div>
        </div>
        
      </div>

    </div>
  );
}
