'use client';

import React, { useState } from 'react';
import NO2Map from "@/components/NO2Map";
import Sidebar from "@/components/Sidebar";

export default function Home() {
  const [selectedYear, setSelectedYear] = useState<number>(2024);
  const [minPopulation, setMinPopulation] = useState<number>(500000);
  const [minNO2, setMinNO2] = useState<number>(0);

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-slate-950 font-sans antialiased text-slate-50">
      
      {/* Floating interactive UI */}
      <Sidebar 
        selectedYear={selectedYear} 
        setSelectedYear={setSelectedYear} 
        minPopulation={minPopulation} 
        setMinPopulation={setMinPopulation} 
        minNO2={minNO2}
        setMinNO2={setMinNO2}
      />

      {/* Fullbleed map view */}
      <NO2Map 
        selectedYear={selectedYear} 
        minPopulation={minPopulation} 
        minNO2={minNO2}
      />
      
    </main>
  );
}
