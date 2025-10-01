export interface CustomRouteProps {
  component: React.ComponentType<any>;
  exact?: boolean;
  path?: string;
}

export interface NavigationOptions {
  delay?: number;
  replace?: boolean;
  state?: any;
  queryParams?: Record<string, string>;
}

