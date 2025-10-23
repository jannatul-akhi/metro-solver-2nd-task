import React, { useState } from "react";
import { RecruitmentSeriesPoint } from "@/interfaces/dashboard";
import { FiChevronDown, FiChevronUp, FiCheck } from "react-icons/fi";

interface Props {
  title?: string;
  series: RecruitmentSeriesPoint[];
}

const RecruitmentChart: React.FC<Props> = ({ title = "Recruitment & Employee Engagement", series }) => {
  const [period, setPeriod] = useState<"Daily" | "Weekly" | "Monthly" | "Quarterly" | "Yearly">("Monthly");
  const [openPeriod, setOpenPeriod] = useState(false);

  const metrics = [
    "Job Openings",
    "New Hires",
    "Applications Received",
    "Interview Stage",
    "Attendance Rate",
    "Absenteeism Rate",
    "Cash Flow Status",
    "Current Balance",
  ];
  const [selectedMetric, setSelectedMetric] = useState<string>(metrics[0]);
  const [openMetric, setOpenMetric] = useState<boolean>(false);

  const width = 600;
  const height = 200;
  const max = Math.max(...series.map((s) => s.value));
  const min = Math.min(...series.map((s) => s.value));
  const points = series
    .map((s, i) => {
      const x = (i / (series.length - 1)) * width;
      const y = height - ((s.value - min) / (max - min || 1)) * height;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-medium text-xl text-[#10192A]">{title}</h3>
        <button
          className="text-xs text-white px-6 py-2 rounded-full border border-gray-200"
          style={{ background: "linear-gradient(0deg, #41295A 0%, #2F0743 100%)" }}
        >
          View Details
        </button>
      </div>
      <div className="rounded-xl border border-accent bg-white p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="relative">
            <button
              onClick={() => setOpenMetric((v) => !v)}
              className="text-xs text-white px-6 py-2 rounded-full border border-gray-200 flex items-center gap-2"
              style={{ background: "linear-gradient(0deg, #41295A 0%, #2F0743 100%)" }}
            >
              {selectedMetric}
              {openMetric ? <FiChevronUp className="opacity-90" /> : <FiChevronDown className="opacity-90" />}
            </button>
            {openMetric && (
              <div className="absolute left-0 mt-3 w-72 rounded-xl border border-gray-200 bg-white shadow-md z-10">
                <ul className="py-2">
                  {metrics.map((m) => (
                    <li key={m}>
                      <button
                        onClick={() => {
                          setSelectedMetric(m);
                          setOpenMetric(false);
                        }}
                        className="flex w-full items-center justify-between px-4 py-3 text-sm text-gray-800 hover:bg-gray-50"
                      >
                        <span>{m}</span>
                        {selectedMetric === m && <FiCheck className="text-primary" />}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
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
        </div>
        <div className="mt-4">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-52">
            <polyline points={points} fill="none" stroke="#7C3AED" strokeWidth={3} />
          </svg>
          <div className="mt-2 grid grid-cols-12 text-[11px] text-gray-500">
            {series.map((s) => (
              <span key={s.month} className="text-center">
                {s.month}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecruitmentChart;