# App Exit Functionality Setup

This document explains how to configure and use the app exit functionality that triggers when specific routes are accessed.

## Overview

The app exit functionality allows you to automatically exit the application when users navigate to specific routes. This works on both web and native platforms.

## Files Created

1. **`src/services/appExitService.ts`** - Core service for handling app exit logic
2. **`src/hooks/useAppExit.ts`** - React hook for easy integration
3. **`src/components/common/AppExitHandler/AppExitHandler.tsx`** - Component that monitors routes
4. **`src/utils/appExitUtils.ts`** - Utility functions for managing exit routes
5. **`src/pages/ExitPage.tsx`** - Demo page showing how to use the functionality

## Configuration

### Basic Setup

The app exit service is configured in `src/web/WebApp.tsx`:

```typescript
appExitService.configure({
  routes: [
    '/exit',
    '/logout', 
    '/close',
    '/quit',
  ],
  confirmMessage: 'Are you sure you want to exit the application?',
  exitOnWeb: true, // Allow exit on web platform
});
```

### Adding Exit Routes

You can add exit routes in several ways:

#### 1. Static Configuration (in WebApp.tsx)
```typescript
appExitService.configure({
  routes: ['/exit', '/logout', '/close'],
  confirmMessage: 'Are you sure you want to exit?',
  exitOnWeb: true,
});
```

#### 2. Dynamic Addition (anywhere in your app)
```typescript
import { addExitRoute } from '@/utils/appExitUtils';

// Add a new exit route
addExitRoute('/shutdown');
```

#### 3. Using the Hook
```typescript
import { useAppExit } from '@/hooks/useAppExit';

const MyComponent = () => {
  const { addExitRoute, removeExitRoute } = useAppExit();
  
  const handleAddExit = () => {
    addExitRoute('/my-exit-route');
  };
  
  return <button onClick={handleAddExit}>Add Exit Route</button>;
};
```

## Usage Examples

### 1. Basic Route-Based Exit

Navigate to any configured exit route (e.g., `/exit`) and the app will show a confirmation dialog and exit if confirmed.

### 2. Programmatic Exit

```typescript
import { triggerAppExit } from '@/utils/appExitUtils';

const handleExit = () => {
  triggerAppExit();
};
```

### 3. Check if Route Should Exit

```typescript
import { shouldExitApp } from '@/utils/appExitUtils';

const currentPath = '/some-route';
if (shouldExitApp(currentPath)) {
  console.log('This route will trigger app exit');
}
```

### 4. Manage Exit Routes

```typescript
import { 
  addExitRoute, 
  removeExitRoute, 
  getExitRoutes 
} from '@/utils/appExitUtils';

// Add a route
addExitRoute('/new-exit-route');

// Remove a route
removeExitRoute('/old-exit-route');

// Get all exit routes
const routes = getExitRoutes();
console.log('Current exit routes:', routes);
```

## Platform Support

### Web Platform
- Uses `window.close()` to close the browser tab/window
- Falls back to `window.location.href = 'about:blank'` if close is not allowed
- Only works if `exitOnWeb: true` is configured

### Native Platform (Capacitor)
- Uses Capacitor's `App.exitApp()` method
- Works on Android and iOS
- Automatically detected using `isPlatform('capacitor')`

## Demo Page

Visit `/exit-demo` to see a demonstration of the app exit functionality. This page allows you to:
- Test manual app exit
- Add/remove exit routes dynamically
- View current exit routes
- See pre-configured exit routes

## Common Exit Routes

The following routes are pre-configured as constants:

```typescript
export const COMMON_EXIT_ROUTES = {
  EXIT: '/exit',
  LOGOUT: '/logout',
  CLOSE: '/close',
  QUIT: '/quit',
  SHUTDOWN: '/shutdown',
} as const;
```

## Customization

### Custom Confirmation Message
```typescript
appExitService.configure({
  routes: ['/exit'],
  confirmMessage: 'Do you really want to close the app?',
  exitOnWeb: true,
});
```

### Disable Web Exit
```typescript
appExitService.configure({
  routes: ['/exit'],
  confirmMessage: 'Exit app?',
  exitOnWeb: false, // Only works on native platforms
});
```

## Integration

The `AppExitHandler` component is automatically included in the WebApp component and monitors route changes. No additional setup is required for basic functionality.

## Troubleshooting

1. **Exit not working on web**: Make sure `exitOnWeb: true` is set in configuration
2. **Routes not triggering exit**: Check that routes are properly added to the configuration
3. **Native app not exiting**: Ensure Capacitor App plugin is properly installed

## Security Considerations

- Always show a confirmation dialog before exiting
- Consider logging exit attempts for analytics
- Be careful with route patterns to avoid accidental exits
- Test thoroughly on both web and native platforms
