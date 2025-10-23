import React from "react";
import SimpleSparkline from "./SimpleSparkline";
import { MetricCardData } from "@/interfaces/dashboard";
import { FiUsers, FiUserPlus, FiCheckCircle, FiXCircle } from "react-icons/fi";

interface Props {
  item: MetricCardData;
}

const percentageText = (value?: number) => {
  if (value === undefined) return "";
  const sign = value > 0 ? "+" : value < 0 ? "-" : "";
  return `${sign}${Math.abs(value).toFixed(1)}%`;
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  "current-employees": FiUsers,
  "new-employees": FiUserPlus,
  "present-today": FiCheckCircle,
  "absent-today": FiXCircle,
};

const MetricCard: React.FC<Props> = ({ item }) => {
  const trendColor = item.color || (item.trendDirection === "up" ? "text-green-600" : item.trendDirection === "down" ? "text-red-600" : "text-gray-400");
  const borderColor = "border-gray-200";
  const Icon = iconMap[item.id] || FiUsers;

  return (
    <div className={`rounded-2xl border ${borderColor} bg-white p-4 shadow-sm`}> 
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3 flex-1">
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-gray-200 bg-gray-50 text-gray-600">
            <Icon className="w-4 h-4" />
          </span>
          <div className="flex-1">
            <p className="text-sm font-semibold text-gray-900">{item.title}</p>
            {item.subtitle && (
          <p className="text-xs text-gray-500 mt-1">{item.subtitle}</p>
        )}
            
          </div>
        </div>
        <div className="mt-1 flex items-center gap-2">
              {item.trendPercent !== undefined && (
                <span className={`text-xs ${trendColor}`}>{percentageText(item.trendPercent)}</span>
              )}
            </div>
        
      </div>

      <div className="mt-3 flex items-end justify-between">
        <p className="text-2xl font-semibold tracking-tight">{item.value}</p>
        {item.sparkline && (
          <SimpleSparkline data={item.sparkline} className="w-24 h-10" stroke={item.color?.includes('green') ? '#16a34a' : item.color?.includes('blue') ? '#2563eb' : item.color?.includes('orange') ? '#ea580c' : item.color?.includes('red') ? '#dc2626' : item.color?.includes('purple') ? '#9333ea' : '#6b7280'} />
        )}
      </div>
    </div>
  );
};

export default MetricCard;