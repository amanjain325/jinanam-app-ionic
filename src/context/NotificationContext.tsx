import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import notificationService from '../services/NotificationService';

interface NotificationContextType {
  isSupported: boolean;
  isEnabled: boolean;
  fcmToken: string | null;
  initializeNotifications: () => Promise<void>;
  requestPermission: () => Promise<void>;
  addNotificationListener: (listener: (notification: any) => void) => void;
  removeNotificationListener: (listener: (notification: any) => void) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

interface NotificationProviderProps {
  children: ReactNode;
}

export const NotificationProvider: React.FC<NotificationProviderProps> = ({ children }) => {
  const [isSupported, setIsSupported] = useState(false);
  const [isEnabled, setIsEnabled] = useState(false);
  const [fcmToken, setFcmToken] = useState<string | null>(null);

  useEffect(() => {
    // Check if notifications are supported
    const supported = notificationService.isSupported();
    setIsSupported(supported);

    if (supported) {
      // Initialize notifications automatically
      initializeNotifications();
    }
  }, []);

  const checkNotificationStatus = async () => {
    try {
      const enabled = await notificationService.isEnabled();
      setIsEnabled(enabled);
      
      if (enabled) {
        const token = notificationService.getFCMToken();
        setFcmToken(token);
      }
    } catch (error) {
      console.error('Error checking notification status:', error);
    }
  };

  const initializeNotifications = async () => {
    try {
      await notificationService.initialize();
      
      // Update status after initialization
      await checkNotificationStatus();
      
      // Set up token listener
      const checkToken = () => {
        const token = notificationService.getFCMToken();
        if (token && token !== fcmToken) {
          setFcmToken(token);
        }
      };
      
      // Check token periodically
      setInterval(checkToken, 1000);
    } catch (error) {
      console.error('Error initializing notifications:', error);
    }
  };

  const addNotificationListener = (listener: (notification: any) => void) => {
    notificationService.addNotificationListener(listener);
  };

  const removeNotificationListener = (listener: (notification: any) => void) => {
    notificationService.removeNotificationListener(listener);
  };

  const requestPermission = async () => {
    try {
      await notificationService.requestPermission();
      await checkNotificationStatus();
    } catch (error) {
      console.error('Error requesting permission:', error);
    }
  };

  const value: NotificationContextType = {
    isSupported,
    isEnabled,
    fcmToken,
    initializeNotifications,
    requestPermission,
    addNotificationListener,
    removeNotificationListener,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = (): NotificationContextType => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
}; 