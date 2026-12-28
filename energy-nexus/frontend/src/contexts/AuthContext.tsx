import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { User, AuthState, LoginCredentials } from '@/types';
import { authService, AuthResponse } from '@/services/authService';
import { resetDemoTransactions } from '@/services/demoTransactionService';

type AuthAction = 
  | { type: 'LOGIN_START' }
  | { type: 'LOGIN_SUCCESS'; payload: User }
  | { type: 'LOGIN_FAILURE'; payload: string }
  | { type: 'LOGOUT' }
  | { type: 'UPDATE_USER'; payload: Partial<User> };

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'LOGIN_START':
      return { ...state, isLoading: true };
    case 'LOGIN_SUCCESS':
      return { user: action.payload, isAuthenticated: true, isLoading: false };
    case 'LOGIN_FAILURE':
      return { user: null, isAuthenticated: false, isLoading: false };
    case 'LOGOUT':
      return { user: null, isAuthenticated: false, isLoading: false };
    case 'UPDATE_USER':
      return state.user ? { ...state, user: { ...state.user, ...action.payload } } : state;
    default:
      return state;
  }
};

interface AuthContextType {
  state: AuthState;
  login: (credentials: LoginCredentials) => Promise<void>;
  demoLogin: () => void;
  logout: () => Promise<void>;
  updateUser: (userData: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, {
    user: null,
    isAuthenticated: false,
    isLoading: true
  });

  useEffect(() => {
    const savedUser = localStorage.getItem('energynexus-user');
    const savedToken = localStorage.getItem('energynexus-token');
    if (savedUser && savedToken) {
      try {
        const user = JSON.parse(savedUser) as User;
        dispatch({ type: 'LOGIN_SUCCESS', payload: user });
      } catch {
        localStorage.removeItem('energynexus-user');
        localStorage.removeItem('energynexus-token');
        dispatch({ type: 'LOGOUT' });
      }
    } else dispatch({ type: 'LOGOUT' });
  }, []);

  const login = async (credentials: LoginCredentials) => {
    dispatch({ type: 'LOGIN_START' });
    try {
      const resp: AuthResponse = await authService.login({
        identifier: credentials.identifier,
        password: credentials.password,
      });
      const user: User = {
        id: resp.user.id,
        fullName: resp.user.fullName,
        name: resp.user.fullName,
        email: resp.user.email,
        phone: resp.user.phone,
        pincode: resp.user.pincode,
        profilePicture: '',
        consumerId: undefined,
        isProsumer: resp.user.isProsumer,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      localStorage.setItem('energynexus-user', JSON.stringify(user));
      localStorage.setItem('energynexus-token', resp.token);
      dispatch({ type: 'LOGIN_SUCCESS', payload: user });
    } catch (error) {
      dispatch({ type: 'LOGIN_FAILURE', payload: 'Login failed' });
      throw error;
    }
  };

  const demoLogin = useCallback(() => {
    resetDemoTransactions();
    const demoUser: User = {
      id: 'demo-prosumer-001',
      fullName: 'Aarav Sharma',
      name: 'Aarav Sharma',
      email: 'demo@energynexus.in',
      phone: '9876543210',
      pincode: '110001',
      profilePicture: '',
      consumerId: 'ENX-DEMO-101',
      isProsumer: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    localStorage.setItem('energynexus-user', JSON.stringify(demoUser));
    localStorage.setItem('energynexus-token', 'demo-mode-token');
    dispatch({ type: 'LOGIN_SUCCESS', payload: demoUser });
  }, []);

  const logout = async () => {
    try {
      if(localStorage.getItem('energynexus-token')!=='demo-mode-token') await authService.logout();
    } catch {
      // ignore logout errors
    }
    localStorage.removeItem('energynexus-user');
    localStorage.removeItem('energynexus-token');
    dispatch({ type: 'LOGOUT' });
  };

  const updateUser = (userData: Partial<User>) => {
    dispatch({ type: 'UPDATE_USER', payload: userData });
    if (state.user) {
      const updatedUser = { ...state.user, ...userData };
      localStorage.setItem('energynexus-user', JSON.stringify(updatedUser));
    }
  };

  return (
    <AuthContext.Provider value={{
      state,
      login,
      demoLogin,
      logout,
      updateUser,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};