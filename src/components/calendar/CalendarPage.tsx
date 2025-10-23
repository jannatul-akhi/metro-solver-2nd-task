"use client";
import React from "react";
import CalendarHeader from "./CalendarHeader";
import CalendarActions from "./CalendarActions";
import CalendarToolbar from "./CalendarToolbar";
import CalendarGrid from "./CalendarGrid";

const CalendarPage: React.FC = () => {
  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between">
        <CalendarHeader dateLabel="November 06, 2024" meetingsCount={2} eventsCount={1} />
        <CalendarActions />
      </div>
      <CalendarToolbar />
      <CalendarGrid />
    </div>
  );
};

export default CalendarPage;