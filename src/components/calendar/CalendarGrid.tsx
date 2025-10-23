"use client";
import React from "react";
import EventCard from "./EventCard";

const days = ["Wed 06", "Thu 07", "Fri 08", "Sat 09", "Sun 10", "Mon 11"];
const times = ["06 AM", "07 AM", "08 AM", "09 AM", "10 AM"];

const CalendarGrid: React.FC = () => {
  return (
    <div className="mt-3 overflow-x-auto">
      <div className="min-w-[1000px] rounded-xl border border-gray-200 bg-white">
        {/* Header row */}
        <div className="grid grid-cols-[100px_repeat(6,1fr)] border-b border-gray-200">
          <div className="h-12 flex items-center justify-center text-xs text-gray-500"></div>
          {days.map((d) => (
            <div key={d} className="h-12 flex items-center justify-center text-sm text-gray-700">
              {d}
            </div>
          ))}
        </div>
        {/* Body rows */}
        {times.map((t, rowIndex) => (
          <div key={t} className="grid grid-cols-[100px_repeat(6,1fr)]">
            {/* Time label */}
            <div className="border-r border-gray-200 h-36 flex items-start justify-center pt-2 text-xs text-gray-500">
              {t}
            </div>
            {days.map((d, colIndex) => (
              <div key={d + rowIndex} className="border-l border-gray-200 border-t h-36 p-2">
                {/* Events positioned to mirror the provided image */}
                {/* 06 AM row */}
                {rowIndex === 0 && colIndex === 0 && (
                  <EventCard
                    person="Tashan Khan"
                    title="Project Review Meeting"
                    timeRange="5:30 AM - 07:00 AM"
                    platform="on Zoom"
                    accentColor="#8B5CF6"
                    avatars={["/images/tahsan.png", "/images/harry.png", "/images/azam.png"]}
                  />
                )}

                {/* 07 AM row */}
                {rowIndex === 1 && colIndex === 0 && (
                  <EventCard
                    person=""
                    title=""
                    timeRange=""
                    platform="on Zoom"
                    accentColor="#A78BFA"
                    avatars={["/images/tahsan.png", "/images/harry.png", "/images/azam.png"]}
                  />
                )}
                {rowIndex === 1 && colIndex === 1 && (
                  <EventCard
                    person="Herry Kane"
                    title="Marketing Strategy"
                    timeRange="7:10 AM - 07:50 AM"
                    accentColor="#6366F1"
                    avatars={["/images/harry.png"]}
                  />
                )}
                {rowIndex === 1 && colIndex === 3 && (
                  <EventCard
                    person="Azam Khan"
                    title="Employee Recruitment"
                    timeRange="8:00 AM - 09:20 AM"
                    platform="on Slack"
                    accentColor="#F59E0B"
                    avatars={["/images/azam.png"]}
                  />
                )}

                {/* 08 AM row */}
                {rowIndex === 2 && colIndex === 0 && (
                  <EventCard
                    person="Herry Brooks"
                    title="Sales Performance"
                    timeRange="6:10 AM - 07:30 AM"
                    accentColor="#EF4444"
                    avatars={["/images/harry.png"]}
                  />
                )}
                {rowIndex === 2 && colIndex === 2 && (
                  <EventCard
                    person="Tashan Khan"
                    title="Project Review Meeting"
                    timeRange="8:30 AM - 09:30 AM"
                    accentColor="#60A5FA"
                    avatars={["/images/tahsan.png"]}
                  />
                )}

                {/* 09 AM row */}
                {rowIndex === 3 && colIndex === 0 && (
                  <EventCard
                    person=""
                    title=""
                    timeRange=""
                    platform="on Zoom"
                    accentColor="#22C55E"
                    avatars={["/images/tahsan.png", "/images/harry.png", "/images/azam.png"]}
                  />
                )}
                {rowIndex === 3 && colIndex === 1 && (
                  <EventCard
                    person="Matt Henry"
                    title="Bi-Weekly Marketing"
                    timeRange="8:30 AM - 09:30 AM"
                    accentColor="#10B981"
                    avatars={["/images/david.png"]}
                  />
                )}
                {rowIndex === 3 && colIndex === 4 && (
                  <EventCard
                    person="Herry Kane"
                    title="Marketing Strategy"
                    timeRange="10:00 AM - 10:30 AM"
                    accentColor="#FDE047"
                    avatars={["/images/harry.png"]}
                  />
                )}

                {/* 10 AM row */}
                {rowIndex === 4 && colIndex === 4 && (
                  <EventCard
                    person="Tim David"
                    title="Quarterly Financial"
                    timeRange="6:00 AM - 06:30 AM"
                    accentColor="#A855F7"
                    avatars={["/images/david.png"]}
                  />
                )}
                {rowIndex === 4 && colIndex === 5 && (
                  <EventCard
                    person="James Henry"
                    title="Customer Feedback"
                    timeRange="8:30 AM - 09:30 AM"
                    platform="on Meet"
                    accentColor="#F59E0B"
                    avatars={["/images/david.png"]}
                  />
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CalendarGrid;