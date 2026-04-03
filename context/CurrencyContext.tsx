'use client';
import { createContext, useContext, useState, useEffect } from 'react';

type Currency = 'GBP' | 'USD';

interface CurrencyContextType {
  currency: Currency;
  setCurrency: (c: Currency) => void;
  formatPrice: (gbp: number, usd: number) => string;
  symbol: string;
}

const CurrencyContext = createContext<CurrencyContextType>({} as CurrencyContextType);

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>('GBP');

  useEffect(() => {
    const saved = localStorage.getItem('vkaapi-currency') as Currency;
    if (saved) setCurrencyState(saved);
  }, []);

  const setCurrency = (c: Currency) => {
    setCurrencyState(c);
    localStorage.setItem('vkaapi-currency', c);
  };

  const formatPrice = (gbp: number, usd: number) => {
    return currency === 'GBP' ? `£${gbp.toFixed(2)}` : `$${usd.toFixed(2)}`;
  };

  const symbol = currency === 'GBP' ? '£' : '$';

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, formatPrice, symbol }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export const useCurrency = () => useContext(CurrencyContext);
