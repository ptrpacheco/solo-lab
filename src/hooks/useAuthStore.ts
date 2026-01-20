import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_URL } from '@env';

interface User {
  id: string;
  name: string;
  surname: string;
  login: string;
  loginType: 'email' | 'phone';
  profilePicture: string;
}

interface AuthResponse {
  success: boolean;
  error?: string;
}

interface UpdateUserData {
  name?: string;
  surname?: string;
  password?: string;
  currentPassword?: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  register: (
    login: string,
    loginType: 'email' | 'phone',
    password: string,
    name: string,
    surname: string
  ) => Promise<AuthResponse>;
  login: (login: string, loginType: 'email' | 'phone', password: string) => Promise<AuthResponse>;
  updateUser: (updateData: UpdateUserData) => Promise<AuthResponse>;
  checkAuth: () => Promise<void>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: null,
  isLoading: false,

  register: async (login, loginType, password, name, surname) => {
    set({ isLoading: true });
    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          surname,
          login,
          loginType,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message || 'Something went wrong');

      await AsyncStorage.setItem('user', JSON.stringify(data.user));
      await AsyncStorage.setItem('token', data.token);

      set({ token: data.token, user: data.user, isLoading: false });

      return { success: true };
    } catch (error) {
      set({ isLoading: false });
      return { success: false, error: (error as Error).message };
    }
  },

  login: async (login, loginType, password) => {
    set({ isLoading: true });

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          login,
          loginType,
          password,
        }),
      });

      const contentType = response.headers.get('content-type');
      let data;

      if (contentType && contentType.includes('application/json')) {
        data = await response.json();
      } else {
        const textResponse = await response.text();
        console.log('Non-JSON response:', textResponse);
        throw new Error('Servidor retornou uma resposta inválida');
      }

      if (!response.ok) {
        throw new Error(data.message || `Erro ${response.status}: ${response.statusText}`);
      }

      await AsyncStorage.setItem('user', JSON.stringify(data.user));
      await AsyncStorage.setItem('token', data.token);

      set({ token: data.token, user: data.user, isLoading: false });

      return { success: true };
    } catch (error) {
      console.log('Login error:', error);
      set({ isLoading: false });

      if ((error as Error).name === 'SyntaxError') {
        return { success: false, error: 'Erro de comunicação com o servidor' };
      }

      return { success: false, error: (error as Error).message || 'Erro desconhecido' };
    }
  },

  updateUser: async (updateData: UpdateUserData) => {
    const { user, token } = get();

    if (!user || !token) {
      return { success: false, error: 'Usuário não autenticado' };
    }

    set({ isLoading: true });

    try {
      const response = await fetch(`${API_URL}/auth/update/${user.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(updateData),
      });

      const contentType = response.headers.get('content-type');
      let data;

      if (contentType && contentType.includes('application/json')) {
        data = await response.json();
      } else {
        const textResponse = await response.text();
        console.log('Non-JSON response:', textResponse);
        throw new Error('Servidor retornou uma resposta inválida');
      }

      if (!response.ok) {
        throw new Error(data.message || `Erro ${response.status}: ${response.statusText}`);
      }

      await AsyncStorage.setItem('user', JSON.stringify(data.user));
      set({ user: data.user, isLoading: false });

      return { success: true };
    } catch (error) {
      console.log('Update user error:', error);
      set({ isLoading: false });

      if ((error as Error).name === 'SyntaxError') {
        return { success: false, error: 'Erro de comunicação com o servidor' };
      }

      return { success: false, error: (error as Error).message || 'Erro desconhecido' };
    }
  },

  logout: async () => {
    await AsyncStorage.removeItem('token');
    await AsyncStorage.removeItem('user');
    set({ token: null, user: null });
  },

  checkAuth: async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      const userJson = await AsyncStorage.getItem('user');

      const user = userJson ? JSON.parse(userJson) : null;

      set({ token, user });
    } catch (error) {
      await AsyncStorage.removeItem('token');
      await AsyncStorage.removeItem('user');
      set({ token: null, user: null });
    }
  },
}));
