"use client";
import React from "react";
import Image from "next/image";

export interface EventCardProps {
  title: string;
  person: string;
  platform?: string; // e.g. on Zoom, on Slack, on Meet
  timeRange: string; // e.g. 8:30 AM - 9:30 AM
  accentColor?: string; // tailwind color or hex
  avatars?: string[]; // image src paths
}

const EventCard: React.FC<EventCardProps> = ({ title, person, platform, timeRange, accentColor = "#6D43E4", avatars = ["/images/tahsan.png", "/images/harry.png", "/images/azam.png"] }) => {
  return (
    <div className="relative rounded-xl border border-gray-200 bg-white p-3 shadow-[0_1px_0_#eee]">
      {/* Participants */}
      <div className="flex items-center gap-1 mb-2">
        <div className="flex -space-x-2">
          {avatars.slice(0, 4).map((src, i) => (
            <Image key={i} src={src} alt="avatar" width={18} height={18} className="w-[18px] h-[18px] rounded-full ring-1 ring-white" />
          ))}
        </div>
        <span className="ml-2 text-[11px] text-gray-500 hidden sm:inline">{platform}</span>
      </div>
      {/* Title and person */}
      <div>
        <p className="text-sm font-medium text-gray-800">{person}</p>
        <p className="text-[11px] text-gray-500">{title}</p>
        <p className="mt-1 text-[11px] text-gray-500">{timeRange}</p>
      </div>
      {/* Accent bar */}
      <div className="absolute left-3 right-3 bottom-1 h-[6px] rounded-full" style={{ background: `linear-gradient(90deg, ${accentColor}, ${accentColor})` }} />
    </div>
  );
};

export default EventCard;