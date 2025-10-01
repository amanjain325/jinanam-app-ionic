import { PushNotifications } from '@capacitor/push-notifications';
import { Capacitor } from '@capacitor/core';
import { STORAGE_KEYS } from '@/constants/storageKeys';
import { storageService } from './storageService';
import { getPlatformInfo } from '@/utils/platformUtils';

export interface NotificationPayload {
  title: string;
  body: string;
  data?: Record<string, any>;
  image?: string;
  badge?: number;
  sound?: string;
}

class NotificationService {
  private isInitialized = false;
  private fcmToken: string | null = null;
  private notificationListeners: Array<(notification: any) => void> = [];

  /**
   * Initialize the notification service
   */
  async initialize(): Promise<void> {
    if (this.isInitialized) {
      return;
    }

    try {
      // Check if running on a native platform
      if (!Capacitor.isNativePlatform()) {
        console.log('Push notifications are only available on native platforms');
        return;
      }

      // Request permission
      const permission = await this.requestPermission();

      if (permission.receive === 'granted') {
        // Register for push notifications
        await PushNotifications.register();

        // Set up listeners
        this.setupListeners();

        this.isInitialized = true;
        console.log('Push notifications initialized successfully');
      } else {
        console.log('Push notification permission denied');
      }
    } catch (error) {
      console.error('Error initializing push notifications:', error);
    }
  }

  /**
   * Request notification permission
   */
  async requestPermission() {
    try {
      const result = await PushNotifications.requestPermissions();
      return result;
    } catch (error) {
      console.error('Error requesting notification permission:', error);
      return { receive: 'denied' };
    }
  }

  /**
   * Set up notification listeners
   */
  private setupListeners(): void {
    // Registration success
    PushNotifications.addListener('registration', (token) => {
      this.fcmToken = token.value;
      console.log('Push registration success, token:', token.value);
      this.onTokenReceived(token.value);
    });

    // Registration error
    PushNotifications.addListener('registrationError', (error) => {
      console.error('Error on registration:', error);
    });

    // Push notification received
    PushNotifications.addListener('pushNotificationReceived', (notification) => {
      console.log('Push notification received:', notification);
      this.onNotificationReceived(notification);
    });

    // Push notification action clicked
    PushNotifications.addListener('pushNotificationActionPerformed', (notification) => {
      console.log('Push notification action performed:', notification);
      this.onNotificationActionPerformed(notification);
    });
  }

  /**
   * Get the FCM token
   */
  getFCMToken(): string | null {
    return this.fcmToken;
  }

  /**
   * Check if notifications are supported
   */
  isSupported(): boolean {
    return getPlatformInfo().isNative;
  }

  /**
   * Check if notifications are enabled
   */
  async isEnabled(): Promise<boolean> {
    try {
      const permission = await PushNotifications.checkPermissions();
      return permission.receive === 'granted';
    } catch (error) {
      console.error('Error checking notification permissions:', error);
      return false;
    }
  }

  /**
   * Add a notification listener
   */
  addNotificationListener(listener: (notification: any) => void): void {
    this.notificationListeners.push(listener);
  }

  /**
   * Remove a notification listener
   */
  removeNotificationListener(listener: (notification: any) => void): void {
    const index = this.notificationListeners.indexOf(listener);
    if (index > -1) {
      this.notificationListeners.splice(index, 1);
    }
  }

  /**
   * Handle token received
   */
  private onTokenReceived(token: string): void {
    // Send token to your backend server
    // this.sendTokenToServer(token);
    storageService.setItem(STORAGE_KEYS.FCM_TOKEN, token);
  }

  /**
   * Handle notification received
   */
  private onNotificationReceived(notification: any): void {
    // Notify all listeners
    this.notificationListeners.forEach(listener => {
      try {
        listener(notification);
      } catch (error) {
        console.error('Error in notification listener:', error);
      }
    });
  }

  /**
   * Handle notification action performed
   */
  private onNotificationActionPerformed(notification: any): void {
    // Handle notification tap/action
    const data = notification.notification.data;

    if (data?.route) {
      // Navigate to specific route
      this.handleNotificationNavigation(data.route, data.params);
    }
  }

  /**
   * Handle navigation based on notification data
   */
  private handleNotificationNavigation(route: string, params?: any): void {
    // Implement navigation logic based on your app's routing
    console.log('Navigating to:', route, 'with params:', params);
    const { url, queryParams } = params;
    window.location.href = `${url}?${queryParams}`;
  }

  /**
   * Clean up listeners
   */
  cleanup(): void {
    try {
      PushNotifications.removeAllListeners();
      this.notificationListeners = [];
      this.isInitialized = false;
    } catch (error) {
      console.error('Error cleaning up notification listeners:', error);
    }
  }
}

// Export singleton instance
export const notificationService = new NotificationService();
export default notificationService; 