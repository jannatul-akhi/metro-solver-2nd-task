"use client";
import React, { useState } from "react";
import { FiPlus } from "react-icons/fi";
import CalendarScheduleModal from "@/components/modal/CalendarScheduleModal";
import CalendarCreateTaskModal from "@/components/modal/CalendarCreateTaskModal";

const CalendarActions: React.FC = () => {
  const [openSchedule, setOpenSchedule] = useState(false);
  const [openCreateTask, setOpenCreateTask] = useState(false);
  return (
    <div className="flex items-center gap-2">
      <button
        className="text-sm px-4 py-2 rounded-full border border-gray-300 text-gray-700 hover:bg-gray-50"
        onClick={() => setOpenSchedule(true)}
      >
        Schedule
      </button>
      <button
        className="text-sm text-white px-4 py-2 rounded-full border border-gray-200 flex items-center gap-2"
        style={{ background: "linear-gradient(0deg, #41295A 0%, #2F0743 100%)" }}
        onClick={() => setOpenCreateTask(true)}
      >
        <FiPlus />
        Create Task
      </button>

      {/* Modals */}
      <CalendarScheduleModal open={openSchedule} onClose={() => setOpenSchedule(false)} />
      <CalendarCreateTaskModal open={openCreateTask} onClose={() => setOpenCreateTask(false)} />
    </div>
  );
};

export default CalendarActions;