"use client";
import React, { useState } from "react";
import { FiUpload, FiUserPlus } from "react-icons/fi";
import NewAccountModal from "@/components/modal/NewAccountModal";

export default function EmployeesHeader() {
  const [openNewAccount, setOpenNewAccount] = useState(false);
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1">
        <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">People Directory</h1>
        <p className="text-gray-500 text-sm">Manage your organization chart and employee profiles</p>
      </div>
      <div className="flex items-center gap-2 sm:gap-3">
        <button className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
          <FiUpload className="text-gray-600" />
          Export
        </button>
        <button
          className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-white"
          style={{ background: "linear-gradient(0deg, #41295A 0%, #2F0743 100%)" }}
          onClick={() => setOpenNewAccount(true)}
        >
          <FiUserPlus />
          Creating New Account
        </button>
      </div>

      {/* Modal */}
      <NewAccountModal open={openNewAccount} onClose={() => setOpenNewAccount(false)} />
    </header>
  );
}