"use client";
import React, { useMemo, useState } from "react";
import Image from "next/image";
import { FiSearch, FiEdit3, FiCheck } from "react-icons/fi";

interface Member {
  name: string;
  handle: string;
  avatar: string;
}

const membersSeed: Member[] = [
  { name: "Olivia Rhye", handle: "@olivia", avatar: "/images/tahsan.png" },
  { name: "Marvin McKinney", handle: "@marvin", avatar: "/images/david.png" },
  { name: "Guy Hawkins", handle: "@guy", avatar: "/images/harry.png" },
  { name: "Arlene McCoy", handle: "@arlene", avatar: "/images/azam.png" },
  { name: "Robert Fox", handle: "@robert", avatar: "/images/tim.png" },
];

export default function EmployeesSearch() {
  const [query, setQuery] = useState("");
  const [openList, setOpenList] = useState(false);
  const [selected, setSelected] = useState<string>("");
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(() => {
    if (showAll) return membersSeed;
    return membersSeed.filter((m) => m.name.toLowerCase().includes(query.toLowerCase()));
  }, [query, showAll]);

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex-1">
        <div className="relative">
          <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 sm:px-4 py-2">
            <FiSearch className="text-gray-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setOpenList(true);
                setShowAll(false);
              }}
              onFocus={() => {
                setOpenList(true);
                setShowAll(true);
              }}
              onClick={() => {
                setOpenList(true);
                setShowAll(true);
              }}
              placeholder="Search for employee..."
              className="w-full bg-transparent outline-none text-sm placeholder:text-gray-400"
            />
          </div>
          {openList && (
            <div className="absolute left-0 mt-2 w-full sm:max-w-md rounded-xl border border-gray-200 bg-white shadow-md z-10">
              <ul className="py-2 max-h-64 overflow-auto">
                {filtered.map((m) => {
                  const isSelected = selected === m.name;
                  return (
                    <li key={m.name}>
                      <button
                        onClick={() => {
                          setSelected(m.name);
                          setQuery(m.name); // fill input with selected member
                          setOpenList(false);
                          setShowAll(false);
                        }}
                        className="flex w-full items-center justify-between px-4 py-3 text-sm text-gray-800 hover:bg-gray-50"
                      >
                        <span className="flex items-center gap-2">
                          <Image src={m.avatar} alt="avatar" width={24} height={24} className="w-6 h-6 rounded-full" />
                          <span className="font-medium">{m.name}</span>
                          <span className="text-gray-400">{m.handle}</span>
                        </span>
                        {isSelected && <FiCheck className="text-primary" />}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </div>
      <div className="flex items-center justify-between sm:justify-end gap-2">
        <button className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
          <FiEdit3 className="text-gray-600" />
          Edit ORG Chart
        </button>
      </div>
    </div>
  );
}