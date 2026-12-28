export * from './analytics';
export * from './wallet';
export * from './settings';

// Common API response types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

// Energy data types
export interface EnergyData {
  date?: string;
  generated?: number;
  consumed?: number;
  sold?: number;
  earnings?: number;
  generation?: number;
  consumption?: number;
  surplus?: number;
  currentPrice?: number;
  todayEarnings?: number;
  todayCarbonOffset?: number;
}

export interface Device {
  deviceId: string;
  connectionStatus: 'Connected' | 'Offline' | 'Unknown';
}

export interface ImpactSummary {
  totalEarnings: number;
  totalSavings: number;
  co2Reduced: number;
}

export enum UserType {
  CUSTOMER = 'CUSTOMER',
  PROSUMER = 'PROSUMER',
}

export interface User {
  id: string;
  fullName?: string;
  name?: string;
  email: string;
  phone: string;
  pincode: string;
  language?: string;
  profilePicture?: string;
  consumerId?: string;
  isBiometric?: boolean;
  userType?: UserType;
  isProsumer?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginCredentials {
  identifier: string;
  password: string;
}

export interface Transaction {
  id: string;
  type: 'sell' | 'buy';
  amount: number;
  pricePerUnit: number;
  totalValue: number;
  timestamp: Date;
  status: 'pending' | 'completed' | 'failed';
  blockchainHash?: string;
  buyerId: string;
  sellerId: string;
}

export type LanguageCode = 'en' | 'hi' | 'ta' | 'te' | 'bn' | 'mr' | 'gu';

export interface Language {
  code: LanguageCode;
  name: string;
  nativeName: string;
  flag: string;
}

export interface LanguageContextType {
  currentLanguage: LanguageCode;
  availableLanguages: Language[];
  changeLanguage: (code: LanguageCode) => void;
  t: (key: string) => string;
}
