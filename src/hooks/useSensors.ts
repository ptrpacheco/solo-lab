import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_URL } from '@env';

interface Sensor {
  _id: string;
  name: string;
  location: {
    latitude: number;
    longitude: number;
  };
  icon?: {
    type: string;
    color: string;
  };
  plantationType: string;
  isConnected: boolean;
  user: string;
}

interface SensorState {
  sensors: Sensor[];
  isLoading: boolean;
  error: string | null;

  fetchSensors: () => Promise<void>;
  fetchSensorById: (sensorId: string) => Promise<Sensor | null>;
  createSensor: (sensor: Omit<Sensor, '_id' | 'user'>) => Promise<boolean>;
  updateSensor: (sensorId: string, updates: Partial<Sensor>) => Promise<boolean>;
  deleteSensor: (sensorId: string) => Promise<boolean>;
}

export const useSensors = create<SensorState>((set, get) => ({
  sensors: [],
  isLoading: false,
  error: null,

  fetchSensors: async () => {
    set({ isLoading: true, error: null });
    try {
      const token = await AsyncStorage.getItem('token');

      const res = await fetch(`${API_URL}/sensor/me`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) throw new Error('Falha ao carregar sensores');

      const data = await res.json();
      set({ sensors: data, isLoading: false });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
    }
  },

  fetchSensorById: async (sensorId: string) => {
    set({ isLoading: true, error: null });
    try {
      const token = await AsyncStorage.getItem('token');

      const res = await fetch(`${API_URL}/sensor/me/${sensorId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error('Sensor não encontrado');

      const data = await res.json();
      set({ isLoading: false });
      return data;
    } catch (err) {
      console.error('Erro ao buscar sensor:', err);
      set({ isLoading: false, error: (err as Error).message });
      return null;
    }
  },

  createSensor: async (sensor) => {
    try {
      const token = await AsyncStorage.getItem('token');

      const res = await fetch(`${API_URL}/sensor`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(sensor),
      });

      if (!res.ok) throw new Error('Erro ao criar sensor');

      await get().fetchSensors();
      return true;
    } catch (err) {
      console.error('Erro ao criar sensor:', err);
      return false;
    }
  },

  updateSensor: async (sensorId, updates) => {
    try {
      const token = await AsyncStorage.getItem('token');

      const res = await fetch(`${API_URL}/sensor/me/${sensorId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(updates),
      });

      if (!res.ok) throw new Error('Erro ao atualizar sensor');

      await get().fetchSensors();
      return true;
    } catch (err) {
      console.error('Erro ao atualizar sensor:', err);
      return false;
    }
  },

  deleteSensor: async (sensorId) => {
    try {
      const token = await AsyncStorage.getItem('token');

      const res = await fetch(`${API_URL}/sensor/${sensorId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error('Erro ao deletar sensor');

      await get().fetchSensors();
      return true;
    } catch (err) {
      console.error('Erro ao deletar sensor:', err);
      return false;
    }
  },
}));
