export type TrendDirection = "up" | "down" | "flat";

export interface MetricCardData {
  id: string;
  title: string;
  value: number | string;
  subtitle?: string;
  trendPercent?: number; // positive or negative
  trendDirection?: TrendDirection;
  color?: string; // e.g. tailwind color token
  sparkline?: number[]; // simple values for a small chart
}

export interface AlertItem {
  id: string;
  title: string;
  status: "Critical" | "Warning" | "Approved" | "Info";
  description: string;
  timeAgo: string; // e.g. "2 hours ago"
}

export interface FinanceSummary {
  totalEarning: number;
  totalExpenses: number;
  totalSales: number;
  salesChangePercent?: number;
}

export interface RecruitmentSeriesPoint {
  month: string; // Jan, Feb, ...
  value: number; // percentage 0-100
}