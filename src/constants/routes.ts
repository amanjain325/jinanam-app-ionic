export const APP_ROUTES: Record<string, string> = {
  // Base pool routes
  BASE: '/',
  APP: '/app',

  // Pool app routes
  HOME: '/app/home',
} as const;

// ===== ROUTE HELPERS =====
// Helper functions for route generation
export const RouteHelpers = {
  // Generate route with parameters
  withParams: (route: string, params: Record<string, string | number>) => {
    let result = route;
    Object.entries(params).forEach(([key, value]) => {
      result = result.replace(`:${key}`, String(value));
    });
    return result;
  }
} as const;
