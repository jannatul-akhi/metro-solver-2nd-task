"use client";
import React, { useState } from "react";
import { FiChevronDown, FiChevronLeft, FiChevronRight, FiFilter, FiUpload } from "react-icons/fi";

const CalendarToolbar: React.FC = () => {
  const [period, setPeriod] = useState<"Daily" | "Weekly" | "Monthly">("Weekly");
  const [openPeriod, setOpenPeriod] = useState(false);

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <button className="px-3 py-2 rounded-full border border-gray-300 text-sm hover:bg-gray-50">Today</button>
        <div className="flex items-center">
          <button aria-label="Previous" className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50">
            <FiChevronLeft />
          </button>
          <button aria-label="Next" className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50">
            <FiChevronRight />
          </button>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <div className="relative">
          <button onClick={() => setOpenPeriod((v) => !v)} className="text-sm px-3 py-2 rounded-full border border-gray-300 text-[#70757F] flex items-center gap-1">
            {period}
            <FiChevronDown className="opacity-80" />
          </button>
          {openPeriod && (
            <div className="absolute right-0 mt-2 w-36 rounded-md border border-gray-200 bg-white shadow-md py-1 z-10">
              {["Daily", "Weekly", "Monthly"].map((opt) => (
                <button key={opt} onClick={() => { setPeriod(opt as typeof period); setOpenPeriod(false); }}
                  className={`block w-full text-left px-3 py-2 text-sm hover:bg-gray-100 ${opt === period ? "text-gray-900 font-medium" : "text-gray-700"}`}>
                  {opt}
                </button>
              ))}
            </div>
          )}
        </div>
        <button className="px-3 py-2 rounded-full border border-gray-300 text-sm text-[#70757F] flex items-center gap-2 hover:bg-gray-50">
          <FiFilter />
          Filter
        </button>
        <button className="px-3 py-2 rounded-full border border-gray-300 text-sm text-[#70757F] flex items-center gap-2 hover:bg-gray-50">
          <FiUpload />
          Export
        </button>
      </div>
    </div>
  );
};

export default CalendarToolbar;