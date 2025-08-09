import React, { createContext, useContext, useState } from 'react';

interface SubscriptionContextType {
  isSubscriptionMode: boolean;
  toggleSubscriptionMode: () => void;
}

const SubscriptionContext = createContext<SubscriptionContextType | undefined>(undefined);

export const useSubscription = () => {
  const context = useContext(SubscriptionContext);
  if (!context) {
    throw new Error('useSubscription must be used within a SubscriptionProvider');
  }
  return context;
};

export const SubscriptionProvider = ({ children }: { children: React.ReactNode }) => {
  const [isSubscriptionMode, setIsSubscriptionMode] = useState(false);

  const toggleSubscriptionMode = () => {
    setIsSubscriptionMode(!isSubscriptionMode);
  };

  return (
    <SubscriptionContext.Provider value={{ isSubscriptionMode, toggleSubscriptionMode }}>
      <div className={isSubscriptionMode ? 'golden-theme min-h-screen' : 'min-h-screen'}>
        {children}
      </div>
    </SubscriptionContext.Provider>
  );
};