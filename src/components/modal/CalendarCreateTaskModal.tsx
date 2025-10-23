"use client";
import React, { useMemo, useState } from "react";
import Image from "next/image";
import { FiX, FiChevronDown, FiUser, FiCalendar, FiClock, FiUpload, FiCheck } from "react-icons/fi";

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
  { name: "Shorab Hossen", handle: "@shorab", avatar: "/images/logo-icon.png" },
  { name: "Olivia Rhye", handle: "@olivia", avatar: "/images/tahsan.png" },
  { name: "Marvin McKinney", handle: "@marvin", avatar: "/images/david.png" },
  { name: "Guy Hawkins", handle: "@guy", avatar: "/images/harry.png" },
  { name: "Arlene McCoy", handle: "@arlene", avatar: "/images/azam.png" },
  { name: "Robert Fox", handle: "@robert", avatar: "/images/tim.png" },
];

const labelOptions = ["Meeting", "Design", "Bug", "Feature", "Research"];

const CalendarCreateTaskModal: React.FC<Props> = ({ open, onClose }) => {
  const [taskTitle, setTaskTitle] = useState("Meeting Client for Dashboard UI");
  const [description, setDescription] = useState("Meeting with a client for a Dashboard UI project...");

  // Member select (single)
  const [memberQuery, setMemberQuery] = useState("");
  const [openMemberList, setOpenMemberList] = useState(false);
  const [selectedMember, setSelectedMember] = useState<Member>(membersSeed[0]);
  const filteredMembers = useMemo(() => {
    return membersSeed.filter((m) =>
      m.name.toLowerCase().includes(memberQuery.toLowerCase())
    );
  }, [memberQuery]);

  // Labels
  const [openLabelList, setOpenLabelList] = useState(false);
  const [selectedLabel, setSelectedLabel] = useState<string>(labelOptions[0]);

  // Date & time
  const [dueDate, setDueDate] = useState("");
  const [dueTime, setDueTime] = useState("");

  // Group & priority
  const groupOptions = ["To Do", "In Progress", "Need Review", "Done"] as const;
  const [selectedGroup, setSelectedGroup] = useState<(typeof groupOptions)[number]>("To Do");
  const priorityOptions = ["Urgent", "High", "Normal", "Low"] as const;
  const [selectedPriority, setSelectedPriority] = useState<(typeof priorityOptions)[number]>("Urgent");

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      {/* Dialog */}
      <div className="absolute inset-0 flex items-center justify-center p-3 sm:p-4">
        <div className="w-full max-w-[95vw] sm:max-w-xl md:max-w-2xl lg:max-w-3xl bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden max-h-[calc(100vh-2rem)] sm:max-h-[calc(100vh-3rem)]">
          {/* Header */}
          <div className="flex items-center justify-between px-4 sm:px-6 pt-5 sm:pt-6">
            <h2 className="text-base sm:text-lg font-semibold text-gray-900">Create New Task</h2>
            <button aria-label="Close" onClick={onClose} className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50">
              <FiX />
            </button>
          </div>
          <div className="px-4 sm:px-6">
            <div className="h-px w-full bg-gray-200 my-3 sm:my-4" />
          </div>

          {/* Body: make scrollable */}
          <div className="px-4 sm:px-6 pb-6 overflow-y-auto max-h-[calc(100vh-12rem)] sm:max-h-[calc(100vh-14rem)]">
            {/* Task Title */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Task Title</label>
              <input
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                placeholder="Meeting Client for Dashboard UI"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Write Description */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Write Description</label>
              <div className="flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm">
                <span className="text-gray-400">{/* spacer for icon alignment */}</span>
                <input
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Meeting with a client for a Dashboard UI project..."
                  className="flex-1 bg-transparent outline-none"
                />
              </div>
            </div>

            {/* Member & Labels */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Add Member */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Add Member</label>
                <div className="relative">
                  <div className="flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm">
                    <FiUser className="text-gray-500" />
                    <div className="flex items-center gap-2 min-w-0">
                      <Image src={selectedMember.avatar} alt="avatar" width={24} height={24} className="w-6 h-6 rounded-full" />
                      <span className="truncate">{selectedMember.name}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setOpenMemberList((v) => !v)}
                      className="ml-auto text-gray-500"
                      aria-label="Open member list"
                    >
                      <FiChevronDown />
                    </button>
                  </div>
                  {openMemberList && (
                    <div className="absolute left-0 mt-2 w-full rounded-xl border border-gray-200 bg-white shadow-md z-10">
                      <div className="px-3 pt-3">
                        <input
                          value={memberQuery}
                          onChange={(e) => setMemberQuery(e.target.value)}
                          placeholder="Search member..."
                          className="w-full rounded-md border border-gray-300 px-2 py-1 text-sm"
                        />
                      </div>
                      <ul className="py-2 max-h-60 overflow-auto">
                        {filteredMembers.map((m) => {
                          const selected = selectedMember.name === m.name;
                          return (
                            <li key={m.name}>
                              <button
                                onClick={() => {
                                  setSelectedMember(m);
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

              {/* Add Labels */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Add Labels</label>
                <div className="relative">
                  <div className="flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm">
                    <span className="text-gray-500">{selectedLabel}</span>
                    <button
                      type="button"
                      onClick={() => setOpenLabelList((v) => !v)}
                      className="ml-auto text-gray-500"
                      aria-label="Open label list"
                    >
                      <FiChevronDown />
                    </button>
                  </div>
                  {openLabelList && (
                    <div className="absolute left-0 mt-2 w-full rounded-xl border border-gray-200 bg-white shadow-md z-10 py-2">
                      {labelOptions.map((opt) => (
                        <button
                          key={opt}
                          onClick={() => {
                            setSelectedLabel(opt);
                            setOpenLabelList(false);
                          }}
                          className={`flex w-full items-center justify-between px-4 py-2 text-sm hover:bg-gray-50 ${opt === selectedLabel ? "text-gray-900 font-medium" : "text-gray-700"}`}
                        >
                          {opt}
                          {opt === selectedLabel && <FiCheck className="text-primary" />}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Date & Time */}
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Due Date</label>
                <div className="flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm">
                  <FiCalendar className="text-gray-500" />
                  <input
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    placeholder="Select date"
                    className="flex-1 bg-transparent outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Add Time</label>
                <div className="flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm">
                  <FiClock className="text-gray-500" />
                  <input
                    value={dueTime}
                    onChange={(e) => setDueTime(e.target.value)}
                    placeholder="Select time"
                    className="flex-1 bg-transparent outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Group & Priority */}
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Add Group</label>
                <div className="space-y-2">
                  {groupOptions.map((g) => (
                    <label key={g} className="flex items-center gap-2 text-sm">
                      <input
                        type="radio"
                        name="task-group"
                        checked={selectedGroup === g}
                        onChange={() => setSelectedGroup(g)}
                        className="rounded-full"
                      />
                      {g}
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Set Priority</label>
                <div className="space-y-2">
                  {priorityOptions.map((p) => (
                    <button
                      key={p}
                      onClick={() => setSelectedPriority(p)}
                      className={`flex w-full items-center justify-between px-3 py-2 rounded-md border text-sm ${selectedPriority === p ? "border-gray-900" : "border-gray-300 text-gray-700"}`}
                    >
                      <span>{p}</span>
                      {selectedPriority === p && <FiCheck className="text-primary" />}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Upload area */}
            <div className="mt-4">
              <div className="rounded-xl border border-gray-300 p-6 text-center">
                <div className="mx-auto w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center mb-2">
                  <FiUpload className="text-gray-500" />
                </div>
                <p className="text-sm text-gray-500">
                  Click to upload or drag and drop
                </p>
                <p className="text-[11px] text-gray-400">SVG, PNG, JPG or GIF (max. 800x400px)</p>
              </div>
            </div>

            {/* Color palette */}
            <div className="mt-4 flex flex-wrap gap-3">
              {[
                "#8B5CF6","#F59E0B","#F43F5E","#FB923C","#60A5FA","#34D399","#EF4444","#10B981","#F97316","#22C55E"
              ].map((c, idx) => (
                <button key={idx} className="w-16 h-6 rounded-full border border-gray-200" style={{ backgroundColor: c }} aria-label={`color-${idx}`} />
              ))}
            </div>

            {/* Footer */}
            <div className="mt-6 flex items-center justify-between">
              <button onClick={onClose} className="px-4 py-2 rounded-full border border-gray-300 text-sm text-gray-700 hover:bg-gray-50">Cancel</button>
              <button className="px-6 py-2 rounded-full text-sm text-white border border-gray-200" style={{ background: "linear-gradient(0deg, #41295A 0%, #2F0743 100%)" }}>Save</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarCreateTaskModal;