"use client";
import React, { useState } from "react";
import { FiX, FiUser, FiMail, FiPhone, FiLock, FiEye, FiEyeOff } from "react-icons/fi";

interface Props {
  open: boolean;
  onClose: () => void;
  onSave?: (payload: { firstName: string; lastName: string; email: string; phone: string; password: string }) => void;
}

const NewAccountModal: React.FC<Props> = ({ open, onClose, onSave }) => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  if (!open) return null;

  const handleSave = () => {
    if (onSave) onSave({ firstName, lastName, email, phone, password });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      {/* Dialog */}
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="w-full max-w-2xl rounded-2xl border border-gray-200 bg-white shadow-xl">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <h2 className="text-base sm:text-lg font-semibold text-gray-900">Creating Employee New Account</h2>
            <button aria-label="Close" onClick={onClose} className="text-gray-500 hover:text-gray-700">
              <FiX />
            </button>
          </div>

          {/* Body */}
          <div className="px-6 py-5 space-y-5">
            {/* Grid: First/Last Name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                <div className="flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2">
                  <FiUser className="text-gray-500" />
                  <input
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Enter name..."
                    className="flex-1 bg-transparent outline-none text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                <div className="flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2">
                  <FiUser className="text-gray-500" />
                  <input
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Enter name..."
                    className="flex-1 bg-transparent outline-none text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Grid: Email/Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <div className="flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2">
                  <FiMail className="text-gray-500" />
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter email..."
                    className="flex-1 bg-transparent outline-none text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                <div className="flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2">
                  <FiPhone className="text-gray-500" />
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter number..."
                    className="flex-1 bg-transparent outline-none text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Grid: Password/Confirm */}
            <div className="grid grid-cols-1  gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <div className="flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2">
                  <FiLock className="text-gray-500" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password..."
                    className="flex-1 bg-transparent outline-none text-sm"
                  />
                  <button type="button" onClick={() => setShowPassword((v) => !v)} className="text-gray-500">
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
                <div className="flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2">
                  <FiLock className="text-gray-500" />
                  <input
                    type={showConfirm ? "text" : "password"}
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    placeholder="Enter password..."
                    className="flex-1 bg-transparent outline-none text-sm"
                  />
                  <button type="button" onClick={() => setShowConfirm((v) => !v)} className="text-gray-500">
                    {showConfirm ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
              </div>
            </div>

            {/* Footer actions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="rounded-full px-4 py-2 text-sm text-white"
                style={{ background: "linear-gradient(0deg, #41295A 0%, #2F0743 100%)" }}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewAccountModal;