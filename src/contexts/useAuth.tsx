import jwtDecode from "jwt-decode";
import { useState, useContext, createContext, useEffect } from "react";
import type { ReactNode } from "react";

// Define types for JWT payload and user
interface JwtPayload {
  id: string;
  name: string;
  role: string;
  exp: number;
}

interface User {
  id: string;
  name: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  logout: () => void;
  isTokenValid: () => boolean;
  initAuth: () => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  // Reactive authentication state
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(
    () => localStorage.getItem("access_token") || null
  );

  useEffect(() => {
    initAuth();
  }, []);

  const initAuth = (): boolean => {
    console.log("Initializing auth...");
    const storedToken = localStorage.getItem("access_token");
    
    if (storedToken) {
      try {
        const decoded = jwtDecode<JwtPayload>(storedToken);
        if (decoded.exp * 1000 < Date.now()) {
          console.log("Token expired");
          clearAuth();
          window.location.href = "/";
          return false;
        }
        const userData: User = {
          id: decoded.id,
          name: decoded.name,
          role: decoded.role,
        };
        setUser(userData);
        setToken(storedToken);
        localStorage.setItem("user", JSON.stringify(userData));
        return true;
      } catch (error) {
        console.error("Error decoding token:", error);
        clearAuth();
        return false;
      }
    }
    return false;
  };

  const clearAuth = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("user");
    // setIsAuthenticated(false);
    setUser(null);
    setToken(null);
  };

  // Clear authentication data
  const logout = () => {
    clearAuth();
    window.location.href = "/";
  };

  const isTokenValid = (): boolean => {
    const storedToken = localStorage.getItem("access_token");
    if (!storedToken) return false;

    try {
      const decoded = jwtDecode<JwtPayload>(storedToken);
      return decoded.exp * 1000 > Date.now();
    } catch {
      return false;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user && isTokenValid(),
        logout,
        isTokenValid,
        initAuth
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
