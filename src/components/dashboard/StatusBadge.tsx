import React from "react";

interface Props {
  status: "Critical" | "Warning" | "Approved" | "Info";
}

const map: Record<Props["status"], { bg: string; text: string }> = {
  Critical: { bg: "bg-red-100", text: "text-red-700" },
  Warning: { bg: "bg-yellow-100", text: "text-yellow-700" },
  Approved: { bg: "bg-green-100", text: "text-green-700" },
  Info: { bg: "bg-blue-100", text: "text-blue-700" },
};

const StatusBadge: React.FC<Props> = ({ status }) => {
  const { bg, text } = map[status];
  return (
    <span className={`text-[10px] px-2 py-1 rounded-full ${bg} ${text}`}>{status}</span>
  );
};

export default StatusBadge;