import type { UmkmData } from '../types/umkm';

export const fetchUmkmData = async (): Promise<UmkmData[]> => {
  try {
    const response = await fetch('/api/umkm');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Fetch API error:", error);
    throw error;
  }
};
