import { Capacitor } from '@capacitor/core';
import { Geolocation } from '@capacitor/geolocation';
import { Device } from '@capacitor/device';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Network } from '@capacitor/network';

export interface WebviewBridgeResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
}

class WebviewBridgeService {
  private browser: any = null;
  private isNative = Capacitor.isNativePlatform();

  setBrowser(browser: any) {
    this.browser = browser;
  }

  /**
   * Inject JavaScript into webview to create native bridge
   * Uses cordova-plugin-inappbrowser postMessage API
   */
  async injectNativeBridge(): Promise<void> {
    if (!this.browser || !this.isNative) return;

    const bridgeCode = `
      (function(){
        if (window.NativeBridge && window.NativeBridge.__ready) { return; }
        const callbacks = new Map();
        let nextId = 1;

        function call(functionName, params) {
          return new Promise((resolve, reject) => {
            try {
              const callbackId = String(nextId++);
              callbacks.set(callbackId, { resolve, reject });
              const payload = { type: 'sampleapp:call', functionName, params: params || null, callbackId };
              if (window.cordova_iab && typeof window.cordova_iab.postMessage === 'function') {
                window.cordova_iab.postMessage(JSON.stringify(payload));
              } else if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.cordova_iab) {
                // Fallback for certain iOS bridges if available
                window.webkit.messageHandlers.cordova_iab.postMessage(payload);
              } else if (window.parent && window.parent !== window && window.parent.postMessage) {
                // Last-resort fallback
                window.parent.postMessage(payload, '*');
              } else {
                callbacks.delete(callbackId);
                reject(new Error('Native bridge channel unavailable'));
              }
            } catch (e) {
              reject(e);
            }
          });
        }

        function __resolve(callbackId, response) {
          const cb = callbacks.get(String(callbackId));
          if (!cb) return;
          callbacks.delete(String(callbackId));
          if (response && response.success) {
            cb.resolve(response);
          } else {
            cb.resolve(response || { success: false, error: 'Unknown error' });
          }
        }

        window.NativeBridge = {
          __ready: true,
          __resolve,
          requestLocationPermission: () => call('requestLocationPermission'),
          getCurrentLocation: () => call('getLocation'),
          takePhoto: () => call('takePhoto'),
          pickImage: () => call('pickImage'),
          getDeviceInfo: () => call('getDeviceInfo'),
          getBatteryInfo: () => call('getBatteryInfo'),
          getNetworkStatus: () => call('getNetworkStatus'),
          callNativeFunction: (functionName, params) => call(functionName, params)
        };

        try { window.dispatchEvent(new Event('native-bridge-ready')); } catch(_e) {}
        console.log('Native bridge injected successfully');
      })();
    `;

    try {
      // @ts-ignore executeScript is available on InAppBrowser instance
      await this.browser.executeScript({ code: bridgeCode });
      console.log('Native bridge injected into webview');
    } catch (error) {
      console.error('Failed to inject native bridge:', error);
    }
  }

  /**
   * Handle native function calls from webview
   */
  async handleNativeCall(functionName: string, params?: any): Promise<any> {
    try {
      switch (functionName) {
        case 'requestLocationPermission':
          return await this.handleRequestLocationPermission();
        case 'getLocation':
          return await this.handleGetLocation();
        case 'takePhoto':
          return await this.handleTakePhoto();
        case 'pickImage':
          return await this.handlePickImage();
        case 'getDeviceInfo':
          return await this.handleGetDeviceInfo();
        case 'getBatteryInfo':
          return await this.handleGetBatteryInfo();
        case 'getNetworkStatus':
          return await this.handleGetNetworkStatus();
        default:
          return { success: false, error: `Unknown function: ${functionName}` };
      }
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }

  /**
   * Send response back to webview, resolving the specific callback by id
   */
  async sendResponseToWebview(callbackId: string, response: any): Promise<void> {
    if (!this.browser) return;

    const responseCode = `
      try {
        if (window.NativeBridge && typeof window.NativeBridge.__resolve === 'function') {
          window.NativeBridge.__resolve('${callbackId}', ${JSON.stringify(response)});
        }
      } catch (e) { console.warn('Bridge resolve failed', e); }
    `;

    try {
      // @ts-ignore executeScript is available on InAppBrowser instance
      await this.browser.executeScript({ code: responseCode });
    } catch (error) {
      console.error('Failed to send response to webview:', error);
    }
  }

  /**
   * Send location update to webview
   */
  async sendLocationToWebview(location: any): Promise<void> {
    if (!this.browser) return;

    const locationCode = `
      if (window.locationCallback) {
        window.locationCallback(${JSON.stringify(location)});
      }
    `;

    try {
      // @ts-ignore executeScript is available on InAppBrowser instance
      await this.browser.executeScript({ code: locationCode });
    } catch (error) {
      console.error('Failed to send location to webview:', error);
    }
  }

  // Handler methods for native functions
  private async handleRequestLocationPermission(): Promise<any> {
    try {
      const permission = await Geolocation.requestPermissions();
      const granted = permission.location === 'granted' || permission.coarseLocation === 'granted';
      return {
        success: granted,
        data: { status: granted ? 'granted' : 'denied' }
      };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }

  private async handleGetLocation(): Promise<any> {
    try {
      // Request permission first (will show dialog if not already granted)
      const permission = await Geolocation.requestPermissions();
      const granted = permission.location === 'granted' || (permission as any).coarseLocation === 'granted';
      if (!granted) {
        return { success: false, error: 'Location permission denied' };
      }

      const position = await Geolocation.getCurrentPosition({
        enableHighAccuracy: true,
        timeout: 10000
      });

      return {
        success: true,
        data: {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
          altitude: position.coords.altitude || undefined,
          altitudeAccuracy: position.coords.altitudeAccuracy || undefined,
          heading: position.coords.heading || undefined,
          speed: position.coords.speed || undefined,
          timestamp: position.timestamp
        }
      };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }

  private async handleTakePhoto(): Promise<any> {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.Uri,
        source: CameraSource.Camera
      });

      return { success: true, data: image.webPath || '' };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }

  private async handlePickImage(): Promise<any> {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.Uri,
        source: CameraSource.Photos
      });

      return { success: true, data: image.webPath || '' };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }

  private async handleGetDeviceInfo(): Promise<any> {
    try {
      const info = await Device.getInfo();
      return { success: true, data: info };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }

  private async handleGetBatteryInfo(): Promise<any> {
    try {
      const batteryInfo = await Device.getBatteryInfo();
      return { success: true, data: batteryInfo };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }

  private async handleGetNetworkStatus(): Promise<any> {
    try {
      const status = await Network.getStatus();
      return { success: true, data: status };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }

  /**
   * Attach message listener to InAppBrowser to receive bridge calls
   */
  attachMessageListener(): void {
    if (!this.browser || !this.browser.on || !this.isNative) return;
    try {
      // Avoid attaching twice
      if (this.browser.__clanectBridgeAttached) return;
      this.browser.__clanectBridgeAttached = true;

      this.browser.on('message').subscribe(async (event: any) => {
        try {
          const data = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
          if (!data || data.type !== 'sampleapp:call') return;
          const { functionName, params, callbackId } = data;
          const result = await this.handleNativeCall(functionName, params);
          await this.sendResponseToWebview(String(callbackId), result);
        } catch (e) {
          try {
            const payload = { success: false, error: (e as any)?.message || 'Bridge error' };
            if (event && event.data && event.data.callbackId) {
              await this.sendResponseToWebview(String(event.data.callbackId), payload);
            }
          } catch { }
        }
      });
    } catch (error) {
      console.error('Failed to attach message listener to webview:', error);
    }
  }
}

export const webviewBridgeService = new WebviewBridgeService();
export default webviewBridgeService; 