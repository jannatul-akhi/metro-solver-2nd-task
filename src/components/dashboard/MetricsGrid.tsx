import React from "react";
import MetricCard from "./MetricCard";
import { MetricCardData } from "@/interfaces/dashboard";

interface Props {
  items: MetricCardData[];
}

const MetricsGrid: React.FC<Props> = ({ items }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {items.map((item) => (
        <MetricCard key={item.id} item={item} />
      ))}
    </div>
  );
};

export default MetricsGrid;