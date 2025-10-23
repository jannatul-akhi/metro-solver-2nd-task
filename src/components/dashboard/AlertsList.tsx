import React, { useState } from "react";
import { AlertItem } from "@/interfaces/dashboard";
import StatusBadge from "./StatusBadge";
import { FiChevronDown } from "react-icons/fi";

interface Props {
  items: AlertItem[];
}

const AlertsList: React.FC<Props> = ({ items }) => {
    const [period, setPeriod] = useState<"Daily" | "Weekly" | "Monthly" | "Quarterly" | "Yearly">("Monthly");
  const [openPeriod, setOpenPeriod] = useState(false);
  return (
    <div>
       <div className="flex items-center justify-between mb-2">
        <h3 className="font-medium text-xl text-[#10192A]">Alerts & Notifications</h3>
        <div className="flex justify-end gap-2">
            <div className="relative">
              <button
                onClick={() => setOpenPeriod((v) => !v)}
                className="text-xs px-6 py-2 rounded-full border border-gray-200 text-[#70757F] flex items-center gap-1"
                
              >
                {period}
                <FiChevronDown className="opacity-80" />
              </button>
              {openPeriod && (
                <div className="absolute right-0 mt-2 w-36 rounded-md border border-gray-200 bg-white shadow-md py-1 z-10">
                  {["Daily", "Weekly", "Monthly", "Quarterly", "Yearly"].map((opt) => (
                    <button
                      key={opt}
                      onClick={() => {
                        setPeriod(opt as typeof period);
                        setOpenPeriod(false);
                      }}
                      className={`block w-full text-left px-3 py-2 text-sm hover:bg-gray-100 ${
                        opt === period ? "text-gray-900 font-medium" : "text-gray-700"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button className="text-xs text-white px-6 py-2 rounded-full border border-gray-200" style={{ background: "linear-gradient(0deg, #41295A 0%, #2F0743 100%)" }}>View Details</button>
          </div>
      </div>
      <div className="rounded-xl border border-accent bg-white p-4">
     
      <ul className="mt-4 space-y-3">
        {items.map((a) => (
          <li key={a.id} className="flex items-center justify-between rounded-lg border border-gray-200 p-3">
            <div>
              <p className="text-sm font-medium text-gray-900">
                {a.title} <span className="ml-2"><StatusBadge status={a.status} /></span>
              </p>
              <p className="text-xs text-gray-500">{a.description}</p>
            </div>
            <span className="text-xs text-gray-400">{a.timeAgo}</span>
          </li>
        ))}
      </ul>
    </div>
    </div>
    
  );
};

export default AlertsList;