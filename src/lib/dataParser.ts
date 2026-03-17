import Papa from 'papaparse';

/**
 * Interface representing our parsed NO2 Data point.
 * We extract longitude, latitude, NO2_VCD, year, and population from the raw CSV.
 */
export interface NO2DataPoint {
  id: number;
  longitude: number;
  latitude: number;
  no2_value: number;
  year: number;
  population: number;
  city: string;
}

/**
 * Fetches and parses the CSV data.
 * The CSV has specific column structures.
 * column 0 = ID_UC_G0
 * column 1 = lon (Longitude)
 * column 2 = lat (Latitude)
 * column 9 = NO2_VCD (NO2 Value)
 *
 * @param csvPath Path to the public CSV file
 * @returns Promise resolving to an array of coordinate and value data points
 */
export async function loadNO2Data(csvPath: string = '/TROPOMI_GHSSMOD_ANNUAL1.csv'): Promise<NO2DataPoint[]> {
  try {
    const response = await fetch(csvPath);
    if (!response.ok) {
      throw new Error(`Failed to fetch CSV file: ${response.statusText}`);
    }

    const csvText = await response.text();

    return new Promise((resolve, reject) => {
      Papa.parse(csvText, {
        header: true,
        dynamicTyping: true,
        skipEmptyLines: true,
        complete: (results) => {
          const mapping: NO2DataPoint[] = [];

          results.data.forEach((row: any) => {
            if (row.lon != null && row.lat != null && row.NO2_VCD != null) {
              mapping.push({
                id: row.ID_UC_G0,
                longitude: parseFloat(row.lon),
                latitude: parseFloat(row.lat),
                no2_value: parseFloat(row.NO2_VCD),
                year: parseInt(row.year, 10) || 0,
                population: parseFloat(row.POP_2020) || 0,
                city: row.city || "Unknown City",
              });
            }
          });

          resolve(mapping);
        },
        error: (error: any) => {
          console.error("Error parsing CSV:", error);
          reject(error);
        }
      });
    });

  } catch (error) {
    console.error("Error loading NO2 data:", error);
    return [];
  }
}
