import React from "react";

interface SparklineProps {
  data: number[];
  className?: string;
  stroke?: string;
}

const SimpleSparkline: React.FC<SparklineProps> = ({ data, className = "w-full h-10", stroke = "#8B5CF6" }) => {
  const width = 100;
  const height = 40;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const points = data
    .map((d, i) => {
      const x = (i / (data.length - 1)) * width;
      const y = height - ((d - min) / (max - min || 1)) * height;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={className}>
      <polyline points={points} fill="none" stroke={stroke} strokeWidth={2} />
    </svg>
  );
};

export default SimpleSparkline;