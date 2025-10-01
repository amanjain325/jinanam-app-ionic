import React from 'react';
import { getPlatformInfo } from '../../../utils/platformUtils';

interface PlatformRendererProps {
  web?: React.ReactNode;
  native?: React.ReactNode;
  children?: React.ReactNode;
}

const PlatformRenderer: React.FC<PlatformRendererProps> = ({ 
  web, 
  native, 
  children 
}) => {
  const platformInfo = getPlatformInfo();
  
  if (platformInfo.isNative && native) {
    return <>{native}</>;
  }
  
  if (platformInfo.isWeb && web) {
    return <>{web}</>;
  }
  
  return <>{children}</>;
};

export default PlatformRenderer; 