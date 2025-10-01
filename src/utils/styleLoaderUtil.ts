// This function will be used to dynamically load CSS modules
export const loadStyleModule = async (moduleName: string) => {
    try {
        // Using dynamic import to load the CSS module
        const module = await import(`../styles/${moduleName}.module.css`);
        return module;
    } catch (error) {
        console.warn(`Style module ${moduleName} not found`);
        return null;
    }
}; 