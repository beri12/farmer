"use client";

import { createContext, ReactNode, useState, useEffect } from "react";

interface ThemeContextType {
  isOpenAddressBox: boolean;
  isOpenAddressPanel: (open: boolean) => void;
}

export const MyContext = createContext<ThemeContextType | null>(null);

const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [isOpenAddressBox, setIsOpenAddressBox] = useState(true);
  const [isMounted, setIsMounted] = useState(false);

  // Set mounted state after component mounts
  useEffect(() => {
    setIsMounted(true);
    const savedState = localStorage.getItem('isOpenAddressBox');
    if (savedState !== null) {
      setIsOpenAddressBox(JSON.parse(savedState));
    }
  }, []);

  // Save state to localStorage whenever it changes (only after mount)
  useEffect(() => {
    if (isMounted) {
      localStorage.setItem('isOpenAddressBox', JSON.stringify(isOpenAddressBox));
    }
  }, [isOpenAddressBox, isMounted]);

  const isOpenAddressPanel = (open: boolean) => {
    setIsOpenAddressBox(open);
  };

  return (
    <MyContext.Provider value={{ isOpenAddressBox, isOpenAddressPanel }}>
      {children}
    </MyContext.Provider>
  );
};

export default ThemeProvider;