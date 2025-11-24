
'use client';

import type { Plan } from '@/components/organizer/plan-card';
import React, { createContext, useContext, useState, ReactNode } from 'react';

type Subscription = {
  planId: string;
  planName: string;
  startDate: Date;
  expiryDate: Date;
};

type SubscriptionContextType = {
  isSubscribed: boolean;
  subscription: Subscription | null;
  activateSubscription: (plan: Plan) => void;
  checkSubscription: () => void;
};

const SubscriptionContext = createContext<SubscriptionContextType | undefined>(
  undefined
);

export function SubscriptionProvider({ children }: { children: ReactNode }) {
  const [subscription, setSubscription] = useState<Subscription | null>(null);

  const activateSubscription = (plan: Plan) => {
    const startDate = new Date();
    let expiryDate = new Date();

    if (plan.id === 'trial') {
      expiryDate.setDate(startDate.getDate() + 7);
    } else if (plan.id === 'monthly') {
      expiryDate.setMonth(startDate.getMonth() + 1);
    } else if (plan.id === 'yearly') {
      expiryDate.setFullYear(startDate.getFullYear() + 1);
    }

    const newSubscription: Subscription = {
      planId: plan.id,
      planName: plan.duration,
      startDate,
      expiryDate,
    };

    setSubscription(newSubscription);
  };

  const checkSubscription = () => {
    if (subscription && subscription.expiryDate < new Date()) {
      // Subscription has expired
      setSubscription(null);
    }
  };

  // In a real app, you might run checkSubscription periodically
  // or on specific app events (e.g., when the app comes to the foreground).

  const value = {
    isSubscribed: !!subscription,
    subscription,
    activateSubscription,
    checkSubscription,
  };

  return (
    <SubscriptionContext.Provider value={value}>
      {children}
    </SubscriptionContext.Provider>
  );
}

export function useSubscription() {
  const context = useContext(SubscriptionContext);
  if (context === undefined) {
    throw new Error('useSubscription must be used within a SubscriptionProvider');
  }
  return context;
}
