import React from 'react';
import { NotificationProvider, useNotifications } from './context';
import PlatformRenderer from './components/common/PlatformRenderer/PlatformRenderer';
import { storageService } from './services/storageService';
import { STORAGE_KEYS } from './constants/storageKeys';
import { Device } from '@capacitor/device';
import webviewBridgeService from './services/WebviewBridgeService';
import { Network } from '@capacitor/network';

// Web App Component (lazy-loaded to keep ionic/css web-only)
const WebApp = React.lazy(() => import('./web/WebApp'));

// Native App Component (with browser redirect)
const NativeAppContent: React.FC = () => {
  const [isAppLoading, setIsAppLoading] = React.useState(true);
  const [browserOpen, setBrowserOpen] = React.useState(false);
  const [isWebpageLoading, setIsWebpageLoading] = React.useState(false);
  const [isOffline, setIsOffline] = React.useState(false);
  const { isSupported, initializeNotifications } = useNotifications();
  const browserRef = React.useRef<any>(null);
  const hasInitialized = React.useRef(false);
  const networkHandleRef = React.useRef<any>(null);
  const backCleanupRef = React.useRef<null | (() => void)>(null);

  const NoNetwork: React.FC = () => (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      flexDirection: 'column',
      gap: 8,
      padding: 24,
      textAlign: 'center'
    }}>
      <img alt="No Network" src="/assets/images/no-internet.png" style={{ width: 96, height: 96, opacity: 0.9 }} onError={(e: any) => { e.currentTarget.style.display = 'none'; }} />
      <h3 style={{ margin: 0 }}>You are offline</h3>
      <p style={{ margin: 0, color: '#6b7280' }}>Please turn on mobile data or Wi‑Fi to continue.</p>
    </div>
  );

  React.useEffect(() => {
    if (hasInitialized.current) return;
    hasInitialized.current = true;

    const openBrowser = async () => {
      try {
        if (isSupported) {
          await initializeNotifications();
        }

        const { InAppBrowser } = await import('@awesome-cordova-plugins/in-app-browser')
        const { App } = await import('@capacitor/app');

        if (browserRef.current) {
          return;
        }

        const browser = InAppBrowser.create('https://app.sampleapp.com', '_blank', {
          location: 'no',
          hideurlbar: 'yes',
          toolbar: 'yes',
          fullscreen: 'no',
          hidden: 'yes',
        });

        browserRef.current = browser;

        webviewBridgeService.setBrowser(browser);
        webviewBridgeService.attachMessageListener();

        setBrowserOpen(true);

        let hasShown = false;
        browser.on('loadstop').subscribe(async () => {
          try {
            const deviceId = await Device.getId();
            const token = storageService.getItem<string>(STORAGE_KEYS.FCM_TOKEN) || '';
            const escaped = token.replace(/\\/g, "\\\\").replace(/'/g, "\\'");
            const code = `
              try {
                localStorage.setItem('${STORAGE_KEYS.FCM_TOKEN}', '${escaped}');
                localStorage.setItem('${STORAGE_KEYS.DEVICE_ID}', '${deviceId.identifier}');
                document.cookie = '${STORAGE_KEYS.FCM_TOKEN}=${escaped}; path=/; max-age=31536000; SameSite=None; Secure; domain=.sampleapp.com';
                window.dispatchEvent(new Event('fcm-ready'));
              } catch (e) {}
            `;
            // @ts-ignore executeScript is available on InAppBrowser instance
            browser.executeScript({ code });

            await webviewBridgeService.injectNativeBridge();
          } catch (e) { }

          if (!hasShown) {
            setIsAppLoading(false);
            // @ts-ignore show is available on InAppBrowser instance
            browser.show();
            hasShown = true;
          }
        });

        browser.on('exit').subscribe(() => {
          setBrowserOpen(false);
          const shouldExit = confirm('Are you sure you want to exit the app?');
          if (shouldExit) {
            App.exitApp();
            browserRef.current = null;
          }
        });
      } catch (error) {
        console.error('Error opening browser:', error);
        setIsAppLoading(false);
      }
    };

    const handleNetworkChange = async (status: { connected: boolean; connectionType: string }) => {
      const nowOffline = !status.connected;
      setIsOffline(nowOffline);
      if (nowOffline) {
        try {
          // Hide the browser if open
          if (browserRef.current && browserOpen && browserRef.current.hide) {
            // @ts-ignore hide is available on InAppBrowser instance
            browserRef.current.hide();
          }
          setIsAppLoading(false);
        } catch { }
        return;
      }

      // Back online: if browser already open, reload; otherwise open it
      try {
        if (browserRef.current && browserOpen) {
          // @ts-ignore executeScript is available on InAppBrowser instance
          browserRef.current.executeScript({ code: 'try{location.reload();}catch(e){}' });
          // @ts-ignore show is available on InAppBrowser instance
          browserRef.current.show && browserRef.current.show();
        } else {
          await openBrowser();
        }
      } catch { }
    };

    const handleBackButton = async () => {
      try {
        const { App } = await import('@capacitor/app');
        if (browserOpen && browserRef.current) {
          try {
            browserRef.current.close();
            setBrowserOpen(false);
            const shouldExit = confirm('Are you sure you want to exit the app?');
            if (shouldExit) {
              App.exitApp();
            }
          } catch (closeError) {
            setBrowserOpen(false);
            const shouldExit = confirm('Are you sure you want to exit the app?');
            if (shouldExit) {
              App.exitApp();
            }
          }
          return;
        }
        const shouldExit = confirm('Are you sure you want to exit the app?');
        if (shouldExit) {
          App.exitApp();
        }
      } catch (error) {
        console.error('Error handling back button:', error);
      }
    };

    const setupBackButtonListener = async () => {
      try {
        const { App } = await import('@capacitor/app');
        const backButtonListener = await App.addListener('backButton', handleBackButton);

        return () => {
          if (backButtonListener) {
            backButtonListener.remove();
          }
        };
      } catch (error) {
        console.error('Error setting up back button listener:', error);
      }
    };

    (async () => {
      // Initial network status check
      try {
        const status = await Network.getStatus();
        await handleNetworkChange(status);
      } catch {
        // If unable to get status, try to proceed to open browser
        await openBrowser();
      }
    })();

    Network.addListener('networkStatusChange', handleNetworkChange).then((handle) => {
      networkHandleRef.current = handle;
    }).catch(() => { });
    setupBackButtonListener().then((off) => {
      backCleanupRef.current = off || null;
    }).catch(() => { });

    return () => {
      hasInitialized.current = false;
      try { networkHandleRef.current && networkHandleRef.current.remove && networkHandleRef.current.remove(); } catch { }
      try { backCleanupRef.current && backCleanupRef.current(); } catch { }
      if (browserRef.current) {
        try {
          browserRef.current.close();
        } catch (e) {
        }
        browserRef.current = null;
      }
    };
  }, []);
  const SplashScreen = React.lazy(() => import('./components/common/SplashScreen/SplashScreen'));

  return (
    <React.Suspense>
      {isOffline ? (
        <NoNetwork />
      ) : (
        <SplashScreen isAppLoading={isAppLoading} isWebpageLoading={isWebpageLoading} />
      )}
    </React.Suspense>
  );
};

const NativeApp: React.FC = () => {
  return (
    <NotificationProvider>
      <NativeAppContent />
    </NotificationProvider>
  );
};

const App: React.FC = () => {

  return (
    <PlatformRenderer
      web={
        <React.Suspense>
          <WebApp />
        </React.Suspense>
      }
      native={<NativeApp />}
    />
  );
};

export default App;