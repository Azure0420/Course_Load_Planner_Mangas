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
        <div className="flex flex-col gap-2 rounded-lg border border-slate-700 p-4">
            <h3 className="text-lg font-semibold">
                {code}: {title}
            </h3>
            <p className="text-sm text-slate-400">{units} units</p>
            {isEnrolled && (
                <span className="w-fit rounded bg-green-600 px-2 py-1 text-xs">
                    Active Load
                </span>
            )}
            <button
                onClick={handleClick}
                className="min-h-11 rounded-lg bg-blue-600 px-4 py-2 text-base font-medium text-white"
            >
                {isEnrolled ? "✅ Enrolled (Click to Drop)" : "➕ Enroll Now"}
            </button>
        </div>
    );
}