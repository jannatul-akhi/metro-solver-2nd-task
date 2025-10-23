"use client";
import React, { useMemo, useState } from "react";
import Image from "next/image";
import { FiX, FiCalendar, FiSearch, FiCheck } from "react-icons/fi";

interface Member {
  name: string;
  handle: string;
  avatar: string;
}

interface Props {
  open: boolean;
  onClose: () => void;
}

const membersSeed: Member[] = [
  { name: "Olivia Rhye", handle: "@olivia", avatar: "/images/tahsan.png" },
  { name: "Marvin McKinney", handle: "@marvin", avatar: "/images/david.png" },
  { name: "Guy Hawkins", handle: "@guy", avatar: "/images/harry.png" },
  { name: "Arlene McCoy", handle: "@arlene", avatar: "/images/azam.png" },
  { name: "Robert Fox", handle: "@robert", avatar: "/images/tim.png" },
];

const CalendarScheduleModal: React.FC<Props> = ({ open, onClose }) => {
  const [taskTitle, setTaskTitle] = useState("Meeting Client for Dashboard UI");
  const [name, setName] = useState("Shorab Hossen");
  const [date, setDate] = useState("24/05/25");
  const [conversationType, setConversationType] = useState<"Message" | "Audio">("Message");
  const [appType, setAppType] = useState("On Zoom");
  // Single selected member instead of multi-select
  const [selectedMember, setSelectedMember] = useState<string>(membersSeed[0].name);
  const [query, setQuery] = useState("");
  // Start closed; open when clicking search button or focusing input
  const [openMemberList, setOpenMemberList] = useState<boolean>(false);

  const [onZoom, setOnZoom] = useState(true);
  const [onMeet, setOnMeet] = useState(false);
  const [onSlack, setOnSlack] = useState(true);
  const [onOwn, setOnOwn] = useState(true);

  const filteredMembers = useMemo(() => {
    return membersSeed.filter((m) => m.name.toLowerCase().includes(query.toLowerCase()));
  }, [query]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      {/* Dialog */}
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="w-full max-w-2xl md:max-w-3xl bg-white rounded-2xl shadow-xl border border-gray-200">
          {/* Header */}
          <div className="flex items-center justify-between px-6 pt-6">
            <h2 className="text-lg font-semibold text-gray-900">Project Meeting Schedule</h2>
            <button aria-label="Close" onClick={onClose} className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50">
              <FiX />
            </button>
          </div>
          <div className="px-6">
            <div className="h-px w-full bg-gray-200 my-4" />
          </div>

          {/* Body */}
          <div className="px-6 pb-6">
            {/* Row: Task Title */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Task Title</label>
              <input
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                placeholder="Meeting Client for Dashboard UI"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Grid: Name + Add Member */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                <div className="flex items-center gap-2">
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm"
                    placeholder="Shorab Hossen"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Add Member</label>
                <div className="relative">
                  <div className="flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm">
                    <button
                      type="button"
                      aria-label="Open member search"
                      onClick={() => setOpenMemberList(true)}
                      className="flex items-center justify-center"
                    >
                      <FiSearch className="text-gray-500" />
                    </button>
                    <input
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      onFocus={() => setOpenMemberList(true)}
                      placeholder="Search something here..."
                      className="flex-1 bg-transparent outline-none"
                    />
                  </div>
                  {openMemberList && (
                    <div className="absolute left-0 mt-2 w-full rounded-xl border border-gray-200 bg-white shadow-md z-10">
                      <ul className="py-2 max-h-60 overflow-auto">
                        {filteredMembers.map((m) => {
                          const selected = selectedMember === m.name;
                          return (
                            <li key={m.name}>
                              <button
                                onClick={() => {
                                  setSelectedMember(m.name);
                                  setOpenMemberList(false);
                                }}
                                className="flex w-full items-center justify-between px-4 py-3 text-sm text-gray-800 hover:bg-gray-50"
                              >
                                <span className="flex items-center gap-2">
                                  <Image src={m.avatar} alt="avatar" width={24} height={24} className="w-6 h-6 rounded-full" />
                                  <span className="font-medium">{m.name}</span>
                                  <span className="text-gray-400">{m.handle}</span>
                                </span>
                                {selected && <FiCheck className="text-primary" />}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Row: Due Date */}
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Due Date</label>
                <div className="flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm">
                  <FiCalendar className="text-gray-500" />
                  <input value={date} onChange={(e) => setDate(e.target.value)} placeholder="24/05/25" className="flex-1 bg-transparent outline-none" />
                </div>
              </div>
            </div>

            {/* Row: Conversation type */}
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">What type of conversation?</label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setConversationType("Message")}
                  className={`px-3 py-2 rounded-full border text-sm ${conversationType === "Message" ? "border-gray-900" : "border-gray-300 text-gray-700"}`}
                >
                  Message
                </button>
                <button
                  onClick={() => setConversationType("Audio")}
                  className={`px-3 py-2 rounded-full border text-sm ${conversationType === "Audio" ? "border-gray-900" : "border-gray-300 text-gray-700"}`}
                >
                  Audio
                </button>
              </div>
            </div>

            {/* Row: App conversation */}
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">What type of app conversation you want?</label>
              <div className="flex items-center gap-2">
                <button className="text-sm px-4 py-2 rounded-full border border-gray-300 text-[#70757F]">{appType}</button>
              </div>
            </div>

            {/* Row: Check options */}
            <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={onZoom} onChange={(e) => setOnZoom(e.target.checked)} className="rounded" />
                  On Zoom
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={onMeet} onChange={(e) => setOnMeet(e.target.checked)} className="rounded" />
                  On Meet
                </label>
              </div>
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={onSlack} onChange={(e) => setOnSlack(e.target.checked)} className="rounded" />
                  On Slack
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={onOwn} onChange={(e) => setOnOwn(e.target.checked)} className="rounded" />
                  On Own
                </label>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-6 flex items-center justify-between">
              <button onClick={onClose} className="px-4 py-2 rounded-full border border-gray-300 text-sm text-gray-700 hover:bg-gray-50">Cancel</button>
              <button className="px-6 py-2 rounded-full text-sm text-white border border-gray-200" style={{ background: "linear-gradient(0deg, #41295A 0%, #2F0743 100%)" }}>Book Now</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarScheduleModal;