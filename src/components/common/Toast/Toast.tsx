import React from 'react';
import { IonToast } from '@ionic/react';
import styles from './Toast.module.css';
import { ToastProps } from '@/types';

const Toast: React.FC<ToastProps> = ({
  isOpen,
  message,
  duration,
  onDidDismiss,
  color = 'dark'
}) => {
  return (
    <IonToast
      isOpen={isOpen}
      message={message}
      duration={duration}
      onDidDismiss={onDidDismiss}
      color={color}
      position="top"
      cssClass={styles.toast}
    />
  );
};

export default Toast; 