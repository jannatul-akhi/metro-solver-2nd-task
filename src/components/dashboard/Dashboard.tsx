"use client";
import React, { useState } from "react";
import MetricsGrid from "./MetricsGrid";
import RecruitmentChart from "./RecruitmentChart";
import FinanceSummaryPanel from "./FinanceSummaryPanel";
import AlertsList from "./AlertsList";
import { alerts, employeeMetricsBottom, employeeMetricsTop, financeSummary, recruitmentSeries } from "./mockData";
import { FiChevronDown } from "react-icons/fi";

const Dashboard: React.FC = () => {
  const [period, setPeriod] = useState<"Daily" | "Weekly" | "Monthly" | "Quarterly" | "Yearly">("Monthly");
  const [openPeriod, setOpenPeriod] = useState(false);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 space-y-6">
      {/* Employee Management */}
      <section>
        <div className="flex justify-between items-center mb-2">
          <div>
            <h2 className="font-medium text-xl text-[#10192A] mb-3">Employee Management</h2>
          </div>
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

        <MetricsGrid items={employeeMetricsTop} />
        <div className="mt-4">
          <MetricsGrid items={employeeMetricsBottom} />
        </div>
      </section>

      {/* Recruitment & Finance */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecruitmentChart series={recruitmentSeries} />
        </div>
        <div>
          <FinanceSummaryPanel data={financeSummary} />
        </div>
      </section>

      {/* Alerts */}
      <section>
        <AlertsList items={alerts} />
      </section>
    </div>
  );
};

export default Dashboard;