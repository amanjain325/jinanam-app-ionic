import React from 'react';
import { IonModal, IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonIcon, } from '@ionic/react';
import { closeOutline } from 'ionicons/icons';
import { ModalProps } from '@/types';

const Modal: React.FC<ModalProps> = ({
  isOpen,
  title,
  onDidDismiss,
  children,
  showCloseButton = true,
  className = '',
  modalConfig,
}) => {
  return (
    <IonModal
      isOpen={isOpen}
      onDidDismiss={onDidDismiss}
      className={className}
      {...modalConfig}
    >
      <IonHeader>
        <IonToolbar>
          <IonTitle>{title}</IonTitle>
          {showCloseButton && (
            <>
              {modalConfig?.hideCloseButton ? null : <IonIcon
                slot={modalConfig?.onConfirm ? 'start' : 'end'}
                icon={closeOutline}
                onClick={onDidDismiss}
                style={{
                  cursor: 'pointer',
                  color: 'var(--ion-color-primary)',
                  fontSize: '24px',
                  margin: '6px',
                }}
              />}
              {modalConfig?.onConfirm && <IonButton
                slot="end"
                fill="clear"
                size='small'
                onClick={modalConfig.onConfirm}
              >
                {modalConfig.confirmText || 'Save'}
              </IonButton>}
            </>
          )}
        </IonToolbar>
      </IonHeader>
      <IonContent>
        {children}
      </IonContent>
    </IonModal>
  );
};

export default Modal; 