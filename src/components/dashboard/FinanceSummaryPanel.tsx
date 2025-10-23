import React from "react";
import { FinanceSummary } from "@/interfaces/dashboard";

interface Props {
  data: FinanceSummary;
}

const currency = (n: number) =>
  new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(n);

const FinanceSummaryPanel: React.FC<Props> = ({ data }) => {
  const percent = Math.min(100, Math.max(0, data.salesChangePercent ?? 0));
  return (
    <div>
      <h3 className="font-medium text-xl text-[#10192A] mb-4">Financial & Sales Statistic</h3>
      <div className="rounded-xl border border-accent bg-white p-4">
      

      <div className="mt-4 grid grid-cols-2 gap-4">
        <div className="rounded-lg border border-gray-200 p-3">
          <p className="text-xs text-gray-500">Total Earning</p>
          <p className="text-lg font-semibold">{currency(data.totalEarning)}</p>
        </div>
        <div className="rounded-lg border border-gray-200 p-3">
          <p className="text-xs text-gray-500">Total Expenses</p>
          <p className="text-lg font-semibold">{currency(data.totalExpenses)}</p>
        </div>
      </div>

      <div className="mt-6 rounded-lg border border-gray-200 p-3">
        <p className="text-sm font-medium">Total Sales</p>
        <p className="text-xs text-gray-500">Improved from last month</p>
        <div className="mt-3 h-3 bg-gray-100 rounded-full">
          <div
            className="h-3 rounded-full bg-primary"
            style={{ width: `${Math.min(100, 90)}%` }}
            aria-label="sales-progress"
          />
        </div>
        <div className="mt-2 flex items-center justify-between">
          <p className="text-xl font-semibold">{currency(data.totalSales)}</p>
          <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-success">
            +{percent.toFixed(1)}% this quarter
          </span>
        </div>
      </div>
    </div>
    </div>
    
  );
};

export default FinanceSummaryPanel;