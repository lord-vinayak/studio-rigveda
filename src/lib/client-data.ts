'use client';

import {
    MandalaSummary,
} from './types';

async function fetchClientData<T>(filePath: string): Promise<T> {
  try {
    const response = await fetch(`/data/${filePath}`);
    if (!response.ok) {
        throw new Error(`Failed to fetch: ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error(`Error fetching client data from /data/${filePath}:`, error);
    if (filePath.includes('summary') || filePath.includes('distribution') || filePath.includes('cultural')) {
        return [] as T;
    }
    return {} as T;
  }
}

export const fetchClientMandalaSummary = () => fetchClientData<MandalaSummary[]>('mandala_summary.json');
