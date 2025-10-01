import React, { createContext, useContext, useState } from 'react';
import Modal from '@/components/common/Modal/Modal';
import { ModalConfig, ModalContextType, ModalData } from '@/types';

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export const ModalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [modals, setModals] = useState<ModalData[]>([]);

  React.useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      // Check if any modal is open when browser back button is pressed
      if (modals.length > 0) {
        event.preventDefault();
        setModals(prev => prev.slice(0, -1));
      }
    };

    // Listen for browser back button
    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [modals.length]);


  const showModal = (title: string, content: React.ReactNode, modalConfig?: ModalConfig) => {
    // Push initial state
    window.history.pushState(null, '', window.location.href);

    setModals(prev => [...prev, { title, content, modalConfig }]);
  };

  const closeModal = () => {
    window.history.back();
    setModals(prev => prev.slice(0, -1));
  };

  return (
    <ModalContext.Provider value={{ showModal, closeModal, modals }}>
      {children}
      {modals.length > 0 && (
        // Only render the top modal
        <Modal
          isOpen={true}
          title={modals[modals.length - 1].title}
          onDidDismiss={closeModal}
          modalConfig={modals[modals.length - 1].modalConfig}
        >
          {modals[modals.length - 1].content}
        </Modal>
      )}
    </ModalContext.Provider>
  );
};

export const useModal = () => {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error('useModal must be used within a ModalProvider');
  return ctx;
}; 