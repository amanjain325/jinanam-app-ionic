import React from 'react';
import { IonReactRouter } from '@ionic/react-router';
import { IonRouterOutlet } from '@ionic/react';
import { Route, Redirect } from 'react-router-dom';
import { APP_ROUTES } from './constants/routes';
import { CustomRouteProps } from './types';
import { useAuth } from './context/AuthContext';
import Home from './web/pages/Home';


export const PrivateRoute: React.FC<CustomRouteProps> = ({ component: Component, ...rest }) => {
  const { isAuthenticated } = useAuth();
  return (
    <Route
      {...rest}
      render={(props) =>
        isAuthenticated ? <Component {...props} /> : <Redirect to={APP_ROUTES.HOME} />
      }
    />
  );
};

export const PublicRoute: React.FC<CustomRouteProps> = ({ component: Component, ...rest }) => {
  const { isAuthenticated } = useAuth();
  return (
    <Route
      {...rest}
      render={(props) =>
        !isAuthenticated ? <Component {...props} /> : <Redirect to={APP_ROUTES.HOME} />
      }
    />
  );
};

const AppRoutes: React.FC = () => {


  return (
    <IonReactRouter>
      <IonRouterOutlet id="main-content">

        {/* Specific redirects for base module routes */}
        <Route exact path={APP_ROUTES.BASE}>
          <Redirect to={APP_ROUTES.HOME} />
        </Route>

        {/* Public routes */}
        <PublicRoute exact path={APP_ROUTES.HOME} component={Home} />

      </IonRouterOutlet>
    </IonReactRouter>
  );
};

export default AppRoutes;