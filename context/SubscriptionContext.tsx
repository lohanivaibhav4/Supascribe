import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";

export interface Subscription {
  id: string;
  name: string;
  iconType?: "app" | "emoji" | "initials";
  iconValue?: string;
  billingCycle: "daily" | "weekly" | "monthly" | "yearly" | "custom";
  customCycleValue?: number;
  customCycleUnit?: "days" | "weeks" | "months" | "years";
  cost: number;
  activationDate: string;
  status: "active" | "inactive";
  reminder: boolean;
  lastBilledDate?: string;
  createdAt: string;
}

interface SubscriptionContextType {
  subscriptions: Subscription[];
  addSubscription: (sub: Subscription) => void;
  updateSubscription: (id: string, sub: Subscription) => void;
  deleteSubscription: (id: string) => void;
  getStats: () => {
    totalCount: number;
    activeCount: number;
    inactiveCount: number;
    monthlyTotal: number;
    lastAdded?: Subscription;
  };
}

const SubscriptionContext = createContext<SubscriptionContextType | undefined>(
  undefined,
);

const SUBSCRIPTIONS_STORAGE_KEY = "@supascribe/subscriptions";
const DEFAULT_SUBSCRIPTIONS: Subscription[] = [
  {
    id: "1",
    name: "Netflix",
    billingCycle: "monthly",
    cost: 15.99,
    activationDate: "2024-01-15",
    status: "active",
    reminder: true,
    lastBilledDate: "2025-05-12",
    createdAt: "2024-01-15",
  },
  {
    id: "2",
    name: "Spotify",
    billingCycle: "monthly",
    cost: 12.99,
    activationDate: "2024-02-20",
    status: "active",
    reminder: false,
    lastBilledDate: "2025-05-12",
    createdAt: "2024-02-20",
  },
  {
    id: "3",
    name: "Adobe Cloud",
    billingCycle: "yearly",
    cost: 119.88,
    activationDate: "2024-03-01",
    status: "inactive",
    reminder: true,
    createdAt: "2024-03-01",
  },
];

export function SubscriptionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>(
    DEFAULT_SUBSCRIPTIONS,
  );
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const loadSubscriptions = async () => {
      try {
        const stored = await AsyncStorage.getItem(SUBSCRIPTIONS_STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored) as Subscription[];
          if (Array.isArray(parsed)) {
            setSubscriptions(parsed);
          }
        }
      } catch (error) {
        console.warn("Failed to load subscriptions from storage", error);
      } finally {
        setIsHydrated(true);
      }
    };

    void loadSubscriptions();
  }, []);

  useEffect(() => {
    const saveSubscriptions = async () => {
      if (!isHydrated) {
        return;
      }

      try {
        await AsyncStorage.setItem(
          SUBSCRIPTIONS_STORAGE_KEY,
          JSON.stringify(subscriptions),
        );
      } catch (error) {
        console.warn("Failed to save subscriptions to storage", error);
      }
    };

    void saveSubscriptions();
  }, [subscriptions, isHydrated]);

  const addSubscription = (sub: Subscription) => {
    setSubscriptions((prev) => [...prev, sub]);
  };

  const updateSubscription = (id: string, sub: Subscription) => {
    setSubscriptions((prev) => prev.map((s) => (s.id === id ? sub : s)));
  };

  const deleteSubscription = (id: string) => {
    setSubscriptions((prev) => prev.filter((s) => s.id !== id));
  };

  const getStats = () => {
    const activeCount = subscriptions.filter(
      (s) => s.status === "active",
    ).length;
    const inactiveCount = subscriptions.filter(
      (s) => s.status === "inactive",
    ).length;

    let monthlyTotal = 0;
    subscriptions.forEach((sub) => {
      if (sub.status === "active") {
        if (sub.billingCycle === "daily") {
          monthlyTotal += sub.cost * 30;
        } else if (sub.billingCycle === "weekly") {
          monthlyTotal += sub.cost * 4.3;
        } else if (sub.billingCycle === "monthly") {
          monthlyTotal += sub.cost;
        } else if (sub.billingCycle === "yearly") {
          monthlyTotal += sub.cost / 12;
        } else if (sub.billingCycle === "custom") {
          const cycleValue = sub.customCycleValue || 1;
          const cycleUnit = sub.customCycleUnit || "months";
          const daysInCycle =
            cycleUnit === "days"
              ? cycleValue
              : cycleUnit === "weeks"
                ? cycleValue * 7
                : cycleUnit === "months"
                  ? cycleValue * 30
                  : cycleValue * 365;
          monthlyTotal += (sub.cost / daysInCycle) * 30;
        }
      }
    });

    const sorted = [...subscriptions].sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );

    return {
      totalCount: subscriptions.length,
      activeCount,
      inactiveCount,
      monthlyTotal: Math.round(monthlyTotal * 100) / 100,
      lastAdded: sorted[0],
    };
  };

  return (
    <SubscriptionContext.Provider
      value={{
        subscriptions,
        addSubscription,
        updateSubscription,
        deleteSubscription,
        getStats,
      }}
    >
      {children}
    </SubscriptionContext.Provider>
  );
}

export function useSubscriptions() {
  const context = useContext(SubscriptionContext);
  if (!context) {
    throw new Error(
      "useSubscriptions must be used within SubscriptionProvider",
    );
  }
  return context;
}
