import React, { useState, useEffect } from 'react';
import './SplashScreen.css';
import { App } from '@capacitor/app';

interface SplashScreenProps {
  isAppLoading: boolean;
  isWebpageLoading: boolean;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ isAppLoading, isWebpageLoading }) => {
  const [appVersion, setAppVersion] = useState<string>('');

  useEffect(() => {
    const getVersion = async () => {
      try {
        const info = await App.getInfo();
        setAppVersion(`v${info.version}`);
      } catch {
        // ignore
      }
    };
    getVersion();
  }, []);

  if (!isAppLoading && !isWebpageLoading) return null;

  return (
    <div className="splash-screen">
      <div className="splash-content">
        <div className="logo-container">
          <div className="app-logo">
            {/* <div className="logo-icon">🚗</div> */}
            <h1 className="app-title">Welcome to Sample App</h1>
            <p className="loading-text">Make in India</p>
          </div>
        </div>

        {isAppLoading && <div className="loading-spinner">
          <div className="spinner">
            <div className="spinner-inner"></div>
          </div>
        </div>}

        {isWebpageLoading && <div className="loading-text">Building your experience...</div>}

        {appVersion && <div className="loading-text">{appVersion}</div>}

      </div>
    </div>
  );
};

export default SplashScreen; 