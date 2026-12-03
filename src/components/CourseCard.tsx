"use client";

import { useState } from "react";
import { useLoad } from "./LoadContext";

interface CourseCardProps {
    code: string;
    title: string;
    units: number;
}

export default function CourseCard({ code, title, units }: CourseCardProps) {
    const [isEnrolled, setIsEnrolled] = useState(false);
    const { addUnits } = useLoad();

    const handleClick = () => {
        addUnits(isEnrolled ? -units : units);
        setIsEnrolled(!isEnrolled);
    };

    return (
        <div
            className={`flex min-w-0 flex-col gap-3 rounded-2xl border p-4 transition sm:p-5 ${isEnrolled
                    ? "border-emerald-500/70 bg-emerald-950/30"
                    : "border-slate-700 bg-slate-900"
                }`}
        >
            <div className="flex items-start justify-between gap-2">
                <span className="rounded-md bg-slate-800 px-2 py-1 text-xs font-semibold tracking-wide text-slate-300">
                    {code}
                </span>
                <span className="rounded-full bg-blue-500/15 px-2.5 py-1 text-xs font-semibold text-blue-300">
                    {units} {units === 1 ? "unit" : "units"}
                </span>
            </div>

            <h3 className="break-words text-lg font-semibold leading-snug">
                {title}
            </h3>

            <div className="min-h-6">
                {isEnrolled && (
                    <span className="inline-block rounded-full bg-emerald-600 px-2.5 py-0.5 text-xs font-semibold text-white">
                        Active Load
                    </span>
                )}
            </div>

            <button
                onClick={handleClick}
                aria-pressed={isEnrolled}
                className={`mt-auto min-h-12 w-full rounded-xl px-4 py-2 text-base font-semibold text-white transition active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 ${isEnrolled
                        ? "bg-emerald-600 hover:bg-emerald-500"
                        : "bg-blue-600 hover:bg-blue-500"
                    }`}
            >
                {isEnrolled ? "✅ Enrolled (Click to Drop)" : "➕ Enroll Now"}
            </button>
        </div>
    );
}