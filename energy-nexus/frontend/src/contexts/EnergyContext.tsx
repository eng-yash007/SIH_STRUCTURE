import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  type ReactNode,
} from "react";
import { getMeter } from "@/services/demoTransactionService";
import { useAuth } from "./AuthContext";

const EnergyContext = createContext<{
  energyData: ReturnType<typeof getMeter>;
  refreshData: () => void;
  isLoading: boolean;
} | null>(null);

export function EnergyProvider({ children }: { children: ReactNode }) {
  useAuth();
  const [, refreshData] = useReducer((n: number) => n + 1, 0);
  useEffect(() => {
    const refresh = () => refreshData();
    window.addEventListener("enx-trade", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("enx-trade", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);
  return (
    <EnergyContext.Provider
      value={{ energyData: getMeter(), refreshData, isLoading: false }}
    >
      {children}
    </EnergyContext.Provider>
  );
}

export const useEnergy = () => {
  const context = useContext(EnergyContext);
  if (!context) {
    throw new Error("useEnergy must be used within an EnergyProvider");
  }
  return context;
};
