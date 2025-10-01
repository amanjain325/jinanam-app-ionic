import React, { createContext, useContext, useState, useCallback } from 'react';
import { IonSpinner } from '@ionic/react';
import styles from '../styles/LoaderContext.module.css';
import { LoaderContextType } from '@/types';
import Loader from '@/components/common/Loader/Loader';

const LoaderContext = createContext<LoaderContextType>({
  showLoader: () => { },
  hideLoader: () => { },
  isLoading: false,
});

export const useLoader = () => useContext(LoaderContext);

export const LoaderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [_, setLoadingCount] = useState(0);

  const showLoader = useCallback(() => {
    setLoadingCount(prev => prev + 1);
    setIsLoading(true);
  }, []);

  const hideLoader = useCallback(() => {
    setLoadingCount(prev => {
      const newCount = prev - 1;
      if (newCount <= 0) {
        setIsLoading(false);
        return 0;
      }
      return newCount;
    });
  }, []);

  return (
    <LoaderContext.Provider value={{ showLoader, hideLoader, isLoading }}>
      {children}
      {isLoading && <Loader show={true} />}
    </LoaderContext.Provider>
  );
}; 