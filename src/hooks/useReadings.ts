import { create } from 'zustand';
import { useAuthStore } from './useAuthStore';
import { API_URL } from '@env';

export interface ReadingStatistics {
  temperature: number;
  humidity: number;
  acidity: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
}

export interface Reading {
  _id: string;
  sensor: string;
  user: string;
  statistics: ReadingStatistics;
  onCreated: string;
  hour?: string;
}

interface ReadingsState {
  readings: Reading[];
  isLoading: boolean;
  error: string | null;

  createReading: (sensorId: string, statistics: ReadingStatistics) => Promise<void>;
  fetchReadingsBySensor: (sensorId: string, date?: string) => Promise<void>;
  fetchMyReadings: (date?: string) => Promise<void>;
  getLatestReading: (sensorId?: string) => Reading | null;
}

export const useReadings = create<ReadingsState>((set, get) => ({
  readings: [],
  isLoading: false,
  error: null,

  createReading: async (sensorId, statistics) => {
    const { token } = useAuthStore.getState();
    set({ isLoading: true, error: null });

    try {
      const response = await fetch(`${API_URL}/reading`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ sensorId, statistics }),
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.error || 'Erro ao criar leitura');

      set((state) => ({
        readings: [data.reading, ...state.readings],
        isLoading: false,
      }));
    } catch (err: any) {
      set({ isLoading: false, error: err.message });
    }
  },

  fetchReadingsBySensor: async (sensorId, date) => {
    const { token } = useAuthStore.getState();
    set({ isLoading: true, error: null });

    try {
      let url = `${API_URL}/reading/me/${sensorId}`;
      if (date) url += `?date=${date}`;

      const response = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Erro ao buscar leituras');

      const sortedReadings = (data.readings || []).sort((a: Reading, b: Reading) => 
        new Date(b.onCreated).getTime() - new Date(a.onCreated).getTime()
      );

      set({ readings: sortedReadings, isLoading: false });
    } catch (err: any) {
      set({ isLoading: false, error: err.message });
    }
  },

  fetchMyReadings: async (date) => {
    const { token } = useAuthStore.getState();
    set({ isLoading: true, error: null });

    try {
      let url = `${API_URL}/reading/me`;
      if (date) url += `?date=${date}`;

      const response = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Erro ao buscar leituras');
      const sortedReadings = (data || []).sort((a: Reading, b: Reading) => 
        new Date(b.onCreated).getTime() - new Date(a.onCreated).getTime()
      );

      set({ readings: sortedReadings, isLoading: false });
    } catch (err: any) {
      set({ isLoading: false, error: err.message });
    }
  },

  getLatestReading: (sensorId?: string) => {
    const { readings } = get();
    
    if (!readings || readings.length === 0) return null;
    if (sensorId) {
      const sensorReadings = readings.filter(reading => reading.sensor === sensorId);
      return sensorReadings.length > 0 ? sensorReadings[0] : null;
    }
    
    return readings[0] || null;
  },
}));