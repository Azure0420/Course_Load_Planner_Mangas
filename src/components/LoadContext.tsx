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
    const full = totalUnits === MAX_UNITS;
    const percent = Math.min((totalUnits / MAX_UNITS) * 100, 100);

    const barColor = overloaded
        ? "bg-red-500"
        : full
            ? "bg-amber-400"
            : "bg-emerald-500";

    return (
        <section
            className={`mb-6 rounded-2xl border p-4 sm:p-5 ${overloaded
                    ? "border-red-500/60 bg-red-950/30"
                    : "border-slate-700 bg-slate-900"
                }`}
        >
            <div className="flex items-end justify-between gap-3">
                <div>
                    <p className="text-sm text-slate-400">Enrolled units</p>
                    <p className="text-3xl font-bold">
                        {totalUnits}
                        <span className="text-lg font-medium text-slate-400">
                            {" "}
                            / {MAX_UNITS}
                        </span>
                    </p>
                </div>
                <p
                    className={`text-right text-sm font-medium ${overloaded ? "text-red-400" : "text-slate-400"
                        }`}
                >
                    {overloaded
                        ? `⚠️ Overload by ${totalUnits - MAX_UNITS}`
                        : `${MAX_UNITS - totalUnits} units left`}
                </p>
            </div>
            <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                    className={`h-full rounded-full transition-all duration-300 ${barColor}`}
                    style={{ width: `${percent}%` }}
                />
            </div>
        </section>
    );
}