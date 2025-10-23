import React, { useState } from "react";
import { AlertItem } from "@/interfaces/dashboard";
import StatusBadge from "./StatusBadge";
import { FiChevronDown, FiAlertTriangle, FiAlertCircle, FiCheckCircle, FiInfo } from "react-icons/fi";

interface Props {
  items: AlertItem[];
}

// Icon mapping for different alert types
const iconMap: Record<string, { Icon: React.ComponentType<{ className?: string }>; bgColor: string; iconColor: string }> = {
  Critical: { Icon: FiAlertTriangle, bgColor: "bg-[#F7F7F7]", iconColor: "text-[#10192A]" },
  Warning: { Icon: FiAlertCircle, bgColor: "bg-[#F7F7F7]", iconColor: "text-[#10192A]" }, 
  Approved: { Icon: FiCheckCircle, bgColor: "bg-[#F7F7F7]", iconColor: "text-[#10192A]" },
  Info: { Icon: FiInfo, bgColor: "bg-[#10192A]", iconColor: "text-blue-600" },
};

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
        {items.map((a) => {
          const iconConfig = iconMap[a.status] || iconMap.Info;
          const { Icon, bgColor, iconColor } = iconConfig;
          
          return (
            <li key={a.id} className="flex items-center justify-between rounded-lg border border-gray-200 p-3">
              <div className="flex items-start gap-3">
                {/* Icon */}
                <div className={`flex items-center justify-center w-10 h-10 rounded-full ${bgColor}`}>
                  <Icon className={`w-5 h-5 ${iconColor}`} />
                </div>
                {/* Content */}
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {a.title} <span className="ml-2"><StatusBadge status={a.status} /></span>
                  </p>
                  <p className="text-xs text-gray-500">{a.description}</p>
                </div>
              </div>
              <span className="text-xs font-medium text-black bg-[#F7F7F7] px-2 py-1 rounded-full">{a.timeAgo}</span>
            </li>
          );
        })}
      </ul>
    </div>
    </div>
    
  );
};

export default AlertsList;