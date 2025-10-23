"use client";
import React from "react";

interface Props {
  dateLabel: string;
  meetingsCount: number;
  eventsCount: number;
}

const CalendarHeader: React.FC<Props> = ({ dateLabel, meetingsCount, eventsCount }) => {
  return (
    <header className="space-y-1">
      <h1 className="text-lg font-semibold text-gray-900">{dateLabel}</h1>
      <p className="text-sm text-gray-500">You have {meetingsCount} meetings and {eventsCount} events today</p>
    </header>
  );
};

export default CalendarHeader;