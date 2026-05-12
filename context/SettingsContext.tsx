import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";

export type Currency = "USD" | "EUR" | "GBP" | "JPY" | "AUD" | "CAD" | "INR";

interface SettingsContextType {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  getCurrencySymbol: (currency?: Currency) => string;
}

const SettingsContext = createContext<SettingsContextType | undefined>(
  undefined,
);
const CURRENCY_STORAGE_KEY = "@supascribe/currency";

const CURRENCY_SYMBOLS: Record<Currency, string> = {
  USD: "$",
  EUR: "€",
  GBP: "£",
  JPY: "¥",
  AUD: "A$",
  CAD: "C$",
  INR: "₹",
};

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrency] = useState<Currency>("USD");
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const loadCurrency = async () => {
      try {
        const stored = await AsyncStorage.getItem(CURRENCY_STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored) as Currency;
          if (Object.prototype.hasOwnProperty.call(CURRENCY_SYMBOLS, parsed)) {
            setCurrency(parsed);
          }
        }
      } catch (error) {
        console.warn("Failed to load currency from storage", error);
      } finally {
        setIsHydrated(true);
      }
    };

    void loadCurrency();
  }, []);

  useEffect(() => {
    const saveCurrency = async () => {
      if (!isHydrated) {
        return;
      }

      try {
        await AsyncStorage.setItem(
          CURRENCY_STORAGE_KEY,
          JSON.stringify(currency),
        );
      } catch (error) {
        console.warn("Failed to save currency to storage", error);
      }
    };

    void saveCurrency();
  }, [currency, isHydrated]);

  const getCurrencySymbol = (curr?: Currency) => {
    return CURRENCY_SYMBOLS[curr || currency];
  };

  return (
    <SettingsContext.Provider
      value={{
        currency,
        setCurrency,
        getCurrencySymbol,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error("useSettings must be used within SettingsProvider");
  }
  return context;
}
