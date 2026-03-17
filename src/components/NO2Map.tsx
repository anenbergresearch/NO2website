'use client';

import React, { useState, useEffect, useMemo } from 'react';
import DeckGL from '@deck.gl/react';
import { ScatterplotLayer, GeoJsonLayer } from '@deck.gl/layers';
import { loadNO2Data, NO2DataPoint } from '@/lib/dataParser';

interface NO2MapProps {
  selectedYear: number;
  minPopulation: number;
  minNO2: number;
}

const INITIAL_VIEW_STATE = {
  longitude: -10,
  latitude: 30,
  zoom: 1,
  pitch: 0,
  bearing: 0
};

export default function NO2Map({ selectedYear, minPopulation, minNO2 }: NO2MapProps) {
  const [data, setData] = useState<NO2DataPoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewState, setViewState] = useState(INITIAL_VIEW_STATE);

  const COUNTRY_BOUNDARIES = 'https://d2ad6b4ur7yvpq.cloudfront.net/naturalearth-3.3.0/ne_50m_admin_0_countries.geojson';

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      const points = await loadNO2Data();
      setData(points);
      setLoading(false);
    }
    fetchData();
  }, []);

  const filteredData = useMemo(() => {
    return data.filter(d => 
      d.year === selectedYear && 
      d.population >= minPopulation && 
      d.no2_value >= minNO2
    );
  }, [data, selectedYear, minPopulation, minNO2]);

  const layers = [
    new GeoJsonLayer({
      id: 'countries',
      data: COUNTRY_BOUNDARIES,
      stroked: true,
      filled: true,
      getFillColor: [15, 23, 42, 255], // Slate 900
      getLineColor: [51, 65, 85, 255], // Slate 700
      lineWidthMinPixels: 1,
    }),
    new ScatterplotLayer({
      id: 'no2-scatter',
      data: filteredData,
      getPosition: (d: NO2DataPoint) => [d.longitude, d.latitude],
      getFillColor: (d: NO2DataPoint) => {
        const t = Math.min(Math.max(d.no2_value / 10.0, 0), 1);
        let r, g, b;
        if (t <= 0.5) {
          const t2 = t * 2;
          // #2166ac (33, 102, 172) to #ffffbf (255, 255, 191)
          r = Math.round(33 + (255 - 33) * t2);
          g = Math.round(102 + (255 - 102) * t2);
          b = Math.round(172 + (191 - 172) * t2);
        } else {
          const t2 = (t - 0.5) * 2;
          // #ffffbf (255, 255, 191) to #b2182b (178, 24, 43)
          r = Math.round(255 + (178 - 255) * t2);
          g = Math.round(255 + (24 - 255) * t2);
          b = Math.round(191 + (43 - 191) * t2);
        }
        return [r, g, b, 200];
      },
      getRadius: (d: NO2DataPoint) => 10000,
      radiusMinPixels: 3,
      radiusMaxPixels: 12,
      pickable: true,
    })
  ];

  // Map Bounds logic (investigating potential crash/bug)
  const onViewStateChange = ({ viewState: nextViewState }: any) => {
    let { latitude } = nextViewState;
    
    // Bounds restriction logic
    if (latitude > 75) latitude = 75;
    if (latitude < -60) latitude = -60;
    
    setViewState({ ...nextViewState, latitude });
    return { ...nextViewState, latitude };
  };

  return (
    <div className="absolute inset-0 w-full h-full bg-slate-950">
      {loading && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 grid place-items-center bg-slate-800/80 px-4 py-2 rounded-full border border-slate-700 shadow-xl text-slate-200 text-sm z-50">
          Loading geospatial data...
        </div>
      )}
      <DeckGL
        viewState={viewState}
        controller={true}
        layers={layers}
        onViewStateChange={onViewStateChange}
        getTooltip={({object}) => object && `${object.city}\nNO2 Density: ${object.no2_value.toFixed(3)}\nPop: ${(object.population / 1000000).toFixed(2)}M`}
      />
    </div>
  );
}
