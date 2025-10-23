"use client";
import React, { useState } from "react";
import { FiUsers, FiUser, FiCalendar, FiClock, FiUmbrella, FiFileText, FiCreditCard, FiFolder, FiAward, FiHeart } from "react-icons/fi";

const tabs = [
  { key: "org", label: "ORG Chart", Icon: FiUsers },
  { key: "profile", label: "Profile", Icon: FiUser },
  { key: "attendance", label: "Attendance", Icon: FiCalendar },
  { key: "time", label: "Time Tracking", Icon: FiClock },
  { key: "leave", label: "Leave Management", Icon: FiUmbrella },
  { key: "requests", label: "Requests", Icon: FiFileText },
  { key: "payment", label: "Payment", Icon: FiCreditCard },
  { key: "document", label: "Document", Icon: FiFolder },
  { key: "skills", label: "Skills", Icon: FiAward },
  { key: "wellness", label: "Wellness", Icon: FiHeart },
];

export default function EmployeesTabs() {
  const [active, setActive] = useState("org");
  return (
    <div className="w-full overflow-x-auto">
      <div className="flex items-center gap-2 sm:gap-3 min-w-max">
        {tabs.map(({ key, label, Icon }) => {
          const selected = key === active;
          return (
            <button
              key={key}
              onClick={() => setActive(key)}
              className={`inline-flex items-center gap-2  px-1 py-2 text-sm font-medium transition-colors ${
                selected
                  ? " border-b-2 border-[#7F56D9] text-[#7F56D9] "
                  : "border-gray-200 text-gray-700 bg-white hover:bg-gray-50"
              }`}
            >
              <Icon className={selected ? "text-[#6331F1]" : "text-gray-500"} />
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}