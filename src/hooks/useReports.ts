import { create } from 'zustand';
import { useAuthStore } from './useAuthStore';
import { API_URL } from '@env';

export interface ReportReading {
  _id: string;
  sensor: string;
  user: string;
  statistics: {
    temperature: number;
    humidity: number;
    acidity: number;
    nitrogen: number;
    phosphorus: number;
    potassium: number;
  };
  onCreated: string;
  hour?: string;
}

export interface SensorInfo {
  id: string;
  name: string;
  location: {
    latitude: number;
    longitude: number;
  };
  plantationType: string;
  icon?: {
    type: string;
    color: string;
  };
  isConnected: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Report {
  sensor: SensorInfo;
  readings: ReportReading[];
  totalReadings: number;
  lastReading?: ReportReading | null;
}

export interface SummarySensorStatistics {
  sensor: {
    id: string;
    name: string;
    plantationType: string;
    location: {
      latitude: number;
      longitude: number;
    };
    icon?: {
      type: string;
      color: string;
    };
  };
  statistics: {
    totalReadings: number;
    averages: {
      temperature: number;
      humidity: number;
      acidity: number;
      nitrogen: number;
      phosphorus: number;
      potassium: number;
    };
    ranges: {
      temperature: { min: number; max: number };
      humidity: { min: number; max: number };
    };
    period: {
      firstReading: string;
      lastReading: string;
    };
  };
}

interface ReportsState {
  reports: Report[];
  summary: SummarySensorStatistics[];
  isLoading: boolean;
  error: string | null;

  fetchReportBySensor: (sensorId: string, date?: string) => Promise<void>;
  fetchReports: (date?: string) => Promise<void>;
  fetchSummary: (date?: string) => Promise<void>;
  fetchLast7DaysSummary: () => Promise<SummarySensorStatistics[]>;
  checkReportsAvailable: (date: string) => Promise<boolean>;
}

export const useReports = create<ReportsState>((set, get) => ({
  reports: [],
  summary: [],
  isLoading: false,
  error: null,

  fetchReportBySensor: async (sensorId, date) => {
    const { token } = useAuthStore.getState();
    set({ isLoading: true, error: null });

    try {
      let url = `${API_URL}/report/me/${sensorId}`;
      if (date) url += `?date=${date}`;

      const response = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Erro ao buscar relatório');

      set({ reports: [data], isLoading: false });
    } catch (err: any) {
      set({ isLoading: false, error: err.message });
    }
  },

  fetchReports: async (date) => {
    const { token } = useAuthStore.getState();
    set({ isLoading: true, error: null });

    try {
      let url = `${API_URL}/report/me`;
      if (date) url += `?date=${date}`;

      const response = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Erro ao buscar relatórios');

      set({ reports: data.reports || [], isLoading: false });
    } catch (err: any) {
      set({ isLoading: false, error: err.message, reports: [] });
    }
  },

  fetchSummary: async (date) => {
    const { token } = useAuthStore.getState();
    set({ isLoading: true, error: null });

    try {
      let url = `${API_URL}/report/summary/me`;
      if (date) url += `?date=${date}`;

      const response = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Erro ao buscar resumo');

      set({ summary: data.sensorStatistics, isLoading: false });
    } catch (err: any) {
      set({ isLoading: false, error: err.message });
    }
  },

  fetchLast7DaysSummary: async (): Promise<SummarySensorStatistics[]> => {
    const { token } = useAuthStore.getState();
    set({ isLoading: true, error: null });
    
    try {
      const summaryPromises = [];
      
      for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dateStr = date.toISOString().split('T')[0];
        
        summaryPromises.push(
          fetch(`${API_URL}/report/summary/me?date=${dateStr}`, {
            headers: { Authorization: `Bearer ${token}` },
          }).then(res => res.json()).catch(() => null)
        );
      }
      
      const results = await Promise.all(summaryPromises);
      
      const validResults = results.filter(result => 
        result && result.sensorStatistics && result.sensorStatistics.length > 0
      );
      
      const allStats = validResults.flatMap(result => result.sensorStatistics);
      
      set({ isLoading: false });
      return allStats;
    } catch (error) {
      set({ isLoading: false, error: 'Erro ao buscar resumos dos últimos 7 dias' });
      return [];
    }
  },

  checkReportsAvailable: async (date: string): Promise<boolean> => {
    const { token } = useAuthStore.getState();
    set({ isLoading: true, error: null });

    try {
      const response = await fetch(`${API_URL}/report/me?date=${date}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await response.json();

      if (response.ok && data.reports && data.summary.sensorsWithReadings > 0) {
        return true;
      }

      set({ isLoading: false });
      return false;
    } catch (error) {
      set({ isLoading: false, error: 'Erro ao verificar disponibilidade de relatórios' });
      return false;
    }
  },
}));