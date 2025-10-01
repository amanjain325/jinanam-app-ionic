import { useHistory } from 'react-router-dom';
import { NavigationOptions } from '@/types';

export const useNavigation = () => {
  let history;

  try {
    history = useHistory();
  } catch (error) {
    console.warn('Failed to get navigation history:', error);
    history = null;
  }

  const navigate = (path: any, options: NavigationOptions = {}) => {
    if (!history) {
      console.warn('Navigation history is not available - likely in modal context, using window.location fallback');
      // Fallback for modal context - use window.location
      const { queryParams } = options;
      const queryParamsString = queryParams && Object.keys(queryParams).length > 0 ? `?${new URLSearchParams(queryParams).toString()}` : '';

      // Use window.location for navigation in modal context
      if (path.startsWith('/')) {
        window.location.href = path + queryParamsString;
      } else {
        // For relative paths, construct the full URL
        const currentPath = window.location.pathname;
        const basePath = currentPath.split('/').slice(0, -1).join('/');
        window.location.href = basePath + '/' + path + queryParamsString;
      }
      return;
    }

    const { delay = 0, replace = false, state, queryParams } = options;

    const queryParamsString = queryParams && Object.keys(queryParams).length > 0 ? `?${new URLSearchParams(queryParams).toString()}` : '';

    if (path == '-1') {
      goBack();
      return;
    }

    if (delay > 0) {
      setTimeout(() => {
        if (replace) {
          history.replace(path + queryParamsString, state);
        } else {
          history.push(path + queryParamsString, state);
        }
      }, delay);
    } else {
      if (replace) {
        history.replace(path + queryParamsString, state);
      } else {
        history.push(path + queryParamsString, state);
      }
    }
  };

  const goBack = () => {
    if (!history) {
      console.warn('Navigation history is not available - likely in modal context, using window.history fallback');
      // Fallback for modal context
      window.history.back();
      return;
    }
    history.goBack();
  };

  const goForward = () => {
    if (!history) {
      console.warn('Navigation history is not available - likely in modal context, using window.history fallback');
      // Fallback for modal context
      window.history.forward();
      return;
    }
    history.goForward();
  };

  return {
    navigate,
    goBack,
    goForward
  };
}; 