import { AlertItem, FinanceSummary, MetricCardData, RecruitmentSeriesPoint } from "@/interfaces/dashboard";

export const employeeMetricsTop: MetricCardData[] = [
  {
    id: "current-employees",
    title: "Current Employees",
    value: 6941,
    subtitle: "Improved from last month",
    trendPercent: 2.5,
    trendDirection: "up",
    color: "text-green-600",
    sparkline: [4, 6, 7, 8, 7, 9, 11, 12],
  },
  {
    id: "new-employees",
    title: "New Employees",
    value: 640,
    subtitle: "Decreased from last month",
    trendPercent: 2.5,
    trendDirection: "up",
    color: "text-blue-600",
    sparkline: [12, 11, 9, 7, 6, 5, 5, 4],
  },
  {
    id: "present-today",
    title: "Present Today",
    value: 580,
    subtitle: "Increased from last month",
    trendPercent: 5.0,
    trendDirection: "up",
    color: "text-orange-600",
    sparkline: [7, 7, 8, 9, 9, 10, 11, 12],
  },
  {
    id: "absent-today",
    title: "Absent Today",
    value: 78,
    subtitle: "Improved from last month",
    trendPercent: 0.8,
    trendDirection: "up",
    color: "text-red-600",
    sparkline: [8, 8, 7, 7, 6, 5, 5, 4],
  },
];

export const employeeMetricsBottom: MetricCardData[] = [
  {
    id: "new-cv",
    title: "New CVs",
    value: 6941,
    subtitle: "Improved from last month",
    trendPercent: 2.5,
    trendDirection: "up",
    color: "text-green-600",
    sparkline: [3, 4, 5, 6, 6, 7, 8, 8],
  },
  {
    id: "intern-requests",
    title: "Intern Requests",
    value: 106,
    subtitle: "Decreased from last month",
    trendPercent: 2.5,
    trendDirection: "up",
    color: "text-gray-600",
    sparkline: [7, 6, 6, 5, 4, 4, 3, 2],
  },
  {
    id: "running-interns",
    title: "Running Interns",
    value: 580,
    subtitle: "Increased from last month",
    trendPercent: 5.0,
    trendDirection: "up",
    color: "text-orange-600",
    sparkline: [5, 6, 6, 7, 8, 8, 9, 10],
  },
  {
    id: "intern-to-employee",
    title: "Intern to Employee",
    value: 640,
    subtitle: "Improved from last month",
    trendPercent: 2.5,
    trendDirection: "up",
    color: "text-purple-600",
    sparkline: [2, 3, 4, 5, 5, 6, 7, 7],
  },
];

export const financeSummary: FinanceSummary = {
  totalEarning: 85953.65,
  totalExpenses: 35750.5,
  totalSales: 456780,
  salesChangePercent: 13.5,
};

export const recruitmentSeries: RecruitmentSeriesPoint[] = [
  { month: "Jan", value: 25 },
  { month: "Feb", value: 32 },
  { month: "Mar", value: 38 },
  { month: "Apr", value: 35 },
  { month: "May", value: 60 },
  { month: "Jun", value: 58 },
  { month: "Jul", value: 62 },
  { month: "Aug", value: 65 },
  { month: "Sep", value: 70 },
  { month: "Oct", value: 68 },
  { month: "Nov", value: 72 },
  { month: "Dec", value: 78 },
];

export const alerts: AlertItem[] = [
  {
    id: "budget-overrun",
    title: "Budget Overrun Alert",
    status: "Critical",
    description: "Marketing department exceeded monthly budget by 15%",
    timeAgo: "2 hours ago",
  },
  {
    id: "performance-review",
    title: "Performance Reviews Due",
    status: "Warning",
    description: "5 employee performance reviews due this week",
    timeAgo: "10 hours ago",
  },
  {
    id: "campaign-launch",
    title: "Campaign Launch",
    status: "Approved",
    description: "Q4 Marketing campaign launching tomorrow",
    timeAgo: "1 day ago",
  },
  {
    id: "high-absenteeism",
    title: "High Absenteeism",
    status: "Warning",
    description: "Attendance rate dropped to 85% this week",
    timeAgo: "2 days ago",
  },
];