import React, { createContext, useContext } from 'react';

const OverlayContext = createContext();

export const OverlayProvider = ({ children, goToView }) => {
  return (
    <OverlayContext.Provider value={{ goToView }}>
      {children}
    </OverlayContext.Provider>
  );
};

export const useOverlay = () => {
  const context = useContext(OverlayContext);
  if (!context) {
    throw new Error('useOverlay must be used within an OverlayProvider');
  }
  return context;
};