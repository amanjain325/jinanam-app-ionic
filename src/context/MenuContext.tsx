import React, { createContext, useContext, useRef } from 'react';

interface MenuContextType {
  menuRef: React.RefObject<HTMLIonMenuElement | null>;
  openMenu: () => void;
  closeMenu: () => void;
  toggleMenu: () => void;
}

const MenuContext = createContext<MenuContextType | undefined>(undefined);

export const MenuProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const menuRef = useRef<HTMLIonMenuElement | null>(null);

  const openMenu = () => {
    if (menuRef.current) {
      menuRef.current.open();
    }
  };

  const closeMenu = () => {
    if (menuRef.current) {
      menuRef.current.close();
    }
  };

  const toggleMenu = () => {
    if (menuRef.current) {
      menuRef.current.toggle();
    }
  };

  return (
    <MenuContext.Provider value={{ menuRef, openMenu, closeMenu, toggleMenu }}>
      {children}
    </MenuContext.Provider>
  );
};

export const useMenuContext = () => {
  const context = useContext(MenuContext);
  if (context === undefined) {
    throw new Error('useMenuContext must be used within a MenuProvider');
  }
  return context;
}; 