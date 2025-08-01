import React, { createContext, useContext, useState, ReactNode } from 'react';

interface SettingsState {
  // Display Settings
  darkMode: boolean;
  compactMode: boolean;
  accentColor: string;
  
  // Notification Settings
  pushNotifications: boolean;
  emailAlerts: boolean;
  priceAlerts: boolean;
  
  // Trading Settings
  defaultCurrency: string;
  autoRefresh: boolean;
  chartTimeframe: string;
  
  // Security Settings
  biometricLogin: boolean;
  hideBalances: boolean;
  sessionTimeout: number;
  
  // Data & Storage
  cacheSize: string;
  exportFormat: string;
  
  // About
  appVersion: string;
}

interface SettingsContextType {
  settings: SettingsState;
  updateSetting: <K extends keyof SettingsState>(key: K, value: SettingsState[K]) => void;
  toggleSetting: (key: keyof SettingsState) => void;
  resetSettings: () => void;
}

const defaultSettings: SettingsState = {
  // Display Settings
  darkMode: true,
  compactMode: false,
  accentColor: 'Blue',
  
  // Notification Settings
  pushNotifications: true,
  emailAlerts: false,
  priceAlerts: true,
  
  // Trading Settings
  defaultCurrency: 'USD',
  autoRefresh: true,
  chartTimeframe: '1 Day',
  
  // Security Settings
  biometricLogin: true,
  hideBalances: false,
  sessionTimeout: 15,
  
  // Data & Storage
  cacheSize: '45.2 MB',
  exportFormat: 'CSV',
  
  // About
  appVersion: '1.0.0',
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
};

interface SettingsProviderProps {
  children: ReactNode;
}

export const SettingsProvider: React.FC<SettingsProviderProps> = ({ children }) => {
  const [settings, setSettings] = useState<SettingsState>(defaultSettings);

  const updateSetting = <K extends keyof SettingsState>(key: K, value: SettingsState[K]) => {
    setSettings(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const toggleSetting = (key: keyof SettingsState) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const resetSettings = () => {
    setSettings(defaultSettings);
  };

  return (
    <SettingsContext.Provider value={{
      settings,
      updateSetting,
      toggleSetting,
      resetSettings,
    }}>
      {children}
    </SettingsContext.Provider>
  );
}; 