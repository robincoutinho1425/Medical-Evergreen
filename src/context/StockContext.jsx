import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { stockItems } from '../data/stock';

const StockContext = createContext(null);

const initialSync = '2026-12-30 04:28 UTC';

export function StockProvider({ children }) {
  const [items, setItems] = useState(stockItems);
  const [lastSync, setLastSync] = useState(initialSync);

  const syncStock = useCallback(() => {
    return new Promise((resolve) => {
      window.setTimeout(() => {
        const now = new Date();
        setLastSync(`${now.toISOString().slice(0, 16).replace('T', ' ')} UTC`);
        resolve();
      }, 450);
    });
  }, []);

  const restock = useCallback((id, amount = 20) => {
    setItems((current) =>
      current.map((item) => {
        if (item.id !== id) return item;
        const qty = item.qty + amount;
        return {
          ...item,
          qty,
          status: item.status === 'Out of Stock' ? 'In Stock' : item.status,
        };
      })
    );
  }, []);

  const value = useMemo(
    () => ({ items, lastSync, syncStock, restock }),
    [items, lastSync, syncStock, restock]
  );

  return <StockContext.Provider value={value}>{children}</StockContext.Provider>;
}

export function useStock() {
  const context = useContext(StockContext);
  if (!context) throw new Error('useStock must be used within a StockProvider');
  return context;
}