"use client";
import React from "react";
import Image from "next/image";
import { FiMoreVertical, FiMapPin } from "react-icons/fi";

export interface Employee {
  id: string;
  name: string;
  role: string;
  location: string;
  avatar?: string;
  color?: string; // badge color
}

export default function EmployeeCard({ employee }: { employee: Employee }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          {employee.avatar ? (
            <Image
              src={employee.avatar}
              alt={employee.name}
              width={40}
              height={40}
              className="w-10 h-10 rounded-full object-cover"
            />
          ) : (
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-white" style={{ backgroundColor: employee.color || "#6331F1" }}>
              {employee.name.split(" ").map((n) => n[0]).join("")}
            </div>
          )}
          <div>
            <div className="font-semibold text-gray-900 text-sm">{employee.name}</div>
            <div className="text-gray-600 text-xs">{employee.role}</div>
          </div>
        </div>
        <button aria-label="More" className="text-gray-500 hover:text-gray-700">
          <FiMoreVertical />
        </button>
      </div>
      <div className="mt-3 flex items-center gap-2 text-xs text-gray-500">
        <FiMapPin />
        <span>{employee.location}</span>
      </div>
    </div>
  );
}