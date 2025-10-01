import { Capacitor } from '@capacitor/core';

export interface PlatformInfo {
  isNative: boolean;
  isWeb: boolean;
  isWebDesktop: boolean;
  isWebMobile: boolean;
  isAndroid: boolean;
  isIOS: boolean;
  platform: string;
}

/**
 * Check if the current web browser is on a mobile device
 */
const isMobileWeb = (): boolean => {
  if (typeof window === 'undefined') return false;

  // Check for mobile user agent
  const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera;
  const mobileRegex = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i;

  // Check for touch capability and screen size
  const hasTouchScreen = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  const isSmallScreen = window.innerWidth < 768;

  return mobileRegex.test(userAgent) || (hasTouchScreen && isSmallScreen);
};

/**
 * Get current platform information
 */
export const getPlatformInfo = (): PlatformInfo => {
  const platform = Capacitor.getPlatform();
  const isWeb = platform === 'web';

  return {
    isNative: Capacitor.isNativePlatform(),
    isWeb,
    isWebDesktop: isWeb && !isMobileWeb(),
    isWebMobile: isWeb && isMobileWeb(),
    isAndroid: platform === 'android',
    isIOS: platform === 'ios',
    platform
  };
};

/**
 * Check if running on native platform (Android/iOS)
 */
export const isNativePlatform = (): boolean => {
  return Capacitor.isNativePlatform();
};

/**
 * Check if running on web platform
 */
export const isWebPlatform = (): boolean => {
  return Capacitor.getPlatform() === 'web';
};

/**
 * Check if running on desktop web browser
 */
export const isWebDesktop = (): boolean => {
  return isWebPlatform() && !isMobileWeb();
};

/**
 * Check if running on mobile web browser
 */
export const isWebMobile = (): boolean => {
  return isWebPlatform() && isMobileWeb();
};

/**
 * Check if running on Android
 */
export const isAndroid = (): boolean => {
  return Capacitor.getPlatform() === 'android';
};

/**
 * Check if running on iOS
 */
export const isIOS = (): boolean => {
  return Capacitor.getPlatform() === 'ios';
};

/**
 * Get platform-specific content
 */
export const getPlatformContent = <T>(webContent: T, nativeContent: T): T => {
  return isNativePlatform() ? nativeContent : webContent;
};

/**
 * Execute platform-specific function
 */
export const executePlatformFunction = <T>(
  webFunction: () => T,
  nativeFunction: () => T
): T => {
  return isNativePlatform() ? nativeFunction() : webFunction();
};

/**
 * Platform-specific hook
 */
export const usePlatform = () => {
  return getPlatformInfo();
}; 