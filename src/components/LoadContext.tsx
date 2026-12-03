"use client";

import { createContext, useContext, useState, ReactNode } from "react";

const MAX_UNITS = 12;

interface LoadContextValue {
    totalUnits: number;
    addUnits: (delta: number) => void;
}

const LoadContext = createContext<LoadContextValue>({
    totalUnits: 0,
    addUnits: () => { },
});

export function LoadProvider({ children }: { children: ReactNode }) {
    const [totalUnits, setTotalUnits] = useState(0);
    const addUnits = (delta: number) => setTotalUnits((prev) => prev + delta);
    return (
        <LoadContext.Provider value={{ totalUnits, addUnits }}>
            {children}
        </LoadContext.Provider>
    );
}

export const useLoad = () => useContext(LoadContext);

export function UnitsTotal() {
    const { totalUnits } = useLoad();
    const overloaded = totalUnits > MAX_UNITS;
    return (
        <p
            className={`mb-4 rounded-lg border p-3 text-base font-semibold ${overloaded
                    ? "border-red-500 text-red-400"
                    : "border-slate-700 text-slate-200"
                }`}
        >
            Enrolled units: {totalUnits} / {MAX_UNITS}
            {overloaded && " ⚠️ Overload"}
        </p>
    );
}