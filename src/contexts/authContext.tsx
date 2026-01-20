import { createContext } from "react";

type AuthContextType = {
  signIn: (userId: string) => void;
  signOut: () => void;
  userId?: string | null;
  isLoading: boolean;
};

export const AuthContext = createContext<AuthContextType>({
  signIn: () => null,
  signOut: () => null,
  userId: null,
  isLoading: false,
});
