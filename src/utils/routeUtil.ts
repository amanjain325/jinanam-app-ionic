export const RouteUtil = {

    isPublicRoute: () => {
        return ['/auth', '/company-code'].includes(window.location.pathname);
    },

    isRouteActive: (route: string) => {
        return window.location.pathname === route || window.location.pathname.startsWith(route);
    },

    getCurrentRoute: () => {
        return window.location.pathname;
    },

    getCurrentRouteParams: () => {
        return window.location.pathname.split('/').pop();
    },

    getCurrentRouteQueryParams: () => {
        const searchParams = new URLSearchParams(window.location.search);
        return Object.fromEntries(searchParams.entries());
    },

    getCurrentRouteHash: () => {
        return window.location.hash;
    },

    getCurrentRouteHost: () => {
        return window.location.host;
    },

    getCurrentRouteProtocol: () => {
        return window.location.protocol;
    },

    getCurrentRoutePort: () => {
        return window.location.port;
    }
}