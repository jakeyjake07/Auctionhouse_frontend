import { createContext, useState, useContext, useEffect } from 'react';
import authService from '../services/authService';
import { jwtDecode } from 'jwt-decode';

interface AuthContextType {
  user: any;
  token: string | null;
  login: (data: any) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => void;
}


interface DecodedToken {
  nameid: string;
  unique_name: string;
  email: string;
  IsAdmin?: string;
  [key: string]: any;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedToken = localStorage.getItem('token');

    if (storedToken) {
      try {
        const decoded: any = jwtDecode(storedToken);
        const userData = {
          id: decoded.id,
          username: decoded.username,
          email: decoded.email,
          isAdmin: decoded.isAdmin === "True"
        };
        setUser(userData);
        setToken(storedToken);
      } catch (error) {
        console.error('Failed to decode token');
      }
    }
    setLoading(false);
  }, []);

  const login = async (data: any) => {
    const response = await authService.login(data);

    const decoded: any = jwtDecode(response.token);

    const userData = {
      id: decoded.id,
      username: decoded.username,
      email: decoded.email,
      isAdmin: decoded.isAdmin === "True"
    };

    localStorage.setItem('token', response.token);
    setToken(response.token);
    setUser(userData);
  };

  const register = async (data: any) => {
    const response = await authService.register(data);

    const decoded: DecodedToken = jwtDecode(response.token);

    const userData = {
      id: decoded.nameid,
      username: decoded.username,
      email: decoded.email,
      isAdmin: decoded.IsAdmin === 'True'
    };

    localStorage.setItem('token', response.token);
    setToken(response.token);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};