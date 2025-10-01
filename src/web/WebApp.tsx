import React, { useEffect } from 'react';
import { IonApp, setupIonicReact } from '@ionic/react';

// Ionic core and utility CSS (web-only)
import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

// Theme variables and global styles (web-only)
import '../theme/variables.css';
import '../styles/global.css';

import { ToastProvider, LoaderProvider, AuthProvider, ModalProvider } from '../context';
import { MenuProvider } from '../context/MenuContext';
import AppRoutes from '../routes';
import { GlobalContextProvider } from '../context/GlobalContext';

setupIonicReact();

const WebApp: React.FC = () => {

  return (
    <IonApp>
      <AuthProvider>
        <GlobalContextProvider>
          <LoaderProvider>
            <ToastProvider>
              <ModalProvider>
                <MenuProvider>
                  <AppRoutes />
                </MenuProvider>
              </ModalProvider>
            </ToastProvider>
          </LoaderProvider>
        </GlobalContextProvider>
      </AuthProvider>
    </IonApp>
  );
};

export default WebApp; 