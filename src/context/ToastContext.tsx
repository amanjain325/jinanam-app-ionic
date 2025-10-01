import React, { createContext, useContext, useState, useCallback } from 'react';
import Toast from '@/components/common/Toast/Toast';
import { ToastContextType } from '@/types';

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toast, setToast] = useState({ isOpen: false, message: '', color: 'dark', duration: 3000 });

  const showToast = useCallback((message: string, color: string = 'dark', duration: number = 3000) => {
    setToast({ isOpen: true, message, color, duration });
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <Toast
        isOpen={toast.isOpen}
        message={toast.message}
        color={toast.color as any}
        duration={toast.duration}
        onDidDismiss={() => setToast(prev => ({ ...prev, isOpen: false }))}
      />
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (context === undefined) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}; 