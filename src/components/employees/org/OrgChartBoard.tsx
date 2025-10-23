"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import OrgChartLines from "./OrgChartLines";
import EmployeeCard, { Employee } from "./EmployeeCard";
import Image from "next/image";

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

// Employees used in the org chart
const employees: Employee[] = [
  { id: "1", name: "Tahsan Khan", role: "Founder • CEO", location: "Boston HQ", color: "#F59E0B", avatar: "/images/tahsan.png" },
  { id: "2", name: "Herry Kane", role: "Engineering", location: "London Office", color: "#10B981", avatar: "/images/harry.png" },
  { id: "3", name: "Herry Brooks", role: "Commercial", location: "London Office", color: "#6366F1", avatar: "/images/david.png" },
  { id: "4", name: "David Warner", role: "Finance", location: "Boston HQ", color: "#EF4444", avatar: "/images/david.png" },
  { id: "5", name: "Azam Khan", role: "Marketing", location: "Boston HQ", color: "#F97316", avatar: "/images/azam.png" },
  { id: "6", name: "Tim David", role: "HR Management", location: "Boston HQ", color: "#8B5CF6", avatar: "/images/tim.png" },
  { id: "7", name: "Joe Root", role: "Account Executive", location: "Boston HQ", color: "#22C55E", avatar: "/images/james.png" },
  { id: "8", name: "Hames James", role: "Account Executive", location: "Boston HQ", color: "#0EA5E9", avatar: "/images/james.png" },
  { id: "9", name: "Jaman Khan", role: "Engineering", location: "Boston HQ", color: "#EC4899", avatar: "/images/jaman.png" },
];

// parent → child edges to match the diagram
const edges: Array<[string, string]> = [
  ["1", "2"], ["1", "3"], ["1", "4"],
  ["3", "5"], ["3", "6"], ["3", "7"],
  ["6", "8"], ["6", "9"],
];

function AddMemberPopover({
  anchor,
  open,
  onClose,
  query,
  setQuery,
  selected,
  setSelected,
}: {
  anchor: { x: number; y: number } | null;
  open: boolean;
  onClose: () => void;
  query: string;
  setQuery: (q: string) => void;
  selected: string;
  setSelected: (s: string) => void;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        onClose();
      }
    }
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open, onClose]);

  const filtered = useMemo(() => {
    if (showAll) return membersSeed;
    return membersSeed.filter((m) => m.name.toLowerCase().includes(query.toLowerCase()));
  }, [query, showAll]);

  if (!open || !anchor) return null;

  const style: React.CSSProperties = {
    position: "absolute",
    left: anchor.x - 160,
    top: anchor.y + 16,
    width: 320,
    zIndex: 50,
  };

  return (
    <div ref={ref} style={style} className="rounded-xl border border-gray-200 bg-white shadow-lg">
      <div className="flex items-center justify-between px-4 pt-3">
        <span className="text-sm font-semibold text-gray-900">Add Member</span>
        <button onClick={onClose} className="text-gray-500 hover:text-gray-700">✕</button>
      </div>
      <div className="px-4 pb-3">
        <div className="mt-2 flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2">
          <Image src="/images/search.png" alt="search" width={16} height={16} />
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowAll(false);
            }}
            onFocus={() => setShowAll(true)}
            onClick={() => setShowAll(true)}
            placeholder="Search member..."
            className="w-full bg-transparent outline-none text-sm placeholder:text-gray-400"
          />
        </div>
      </div>
      <ul className="py-2 max-h-64 overflow-auto">
        {filtered.map((m) => {
          const isSelected = selected === m.name;
          return (
            <li key={m.name}>
              <button
                onClick={() => {
                  setSelected(m.name);
                  setQuery(m.name); // fill input with selected member
                  setShowAll(false);
                }}
                className="flex w-full items-center justify-between px-4 py-3 text-sm text-gray-800 hover:bg-gray-50"
              >
                <span className="flex items-center gap-2">
                  <Image src={m.avatar} alt="avatar" width={24} height={24} className="w-6 h-6 rounded-full" />
                  <span className="font-medium">{m.name}</span>
                  <span className="text-gray-400">{m.handle}</span>
                </span>
                {isSelected && <span className="text-primary">✔</span>}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function OrgChartBoard() {
  const [addOpen, setAddOpen] = useState(false);
  const [anchor, setAnchor] = useState<{ x: number; y: number } | null>(null);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState("");

  // Container ref for lines overlay and position calculations
  const containerRef = useRef<HTMLDivElement | null>(null);

  return (
    <div className="rounded-2xl border border-gray-100 bg-white">
      {/* dotted background */}
      <div
        ref={containerRef}
        className="relative rounded-2xl p-4 sm:p-6"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(0,0,0,0.06) 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      >
        {/* Lines overlay (hidden on xs for readability) */}
        <div className="hidden sm:block">
          <OrgChartLines
            containerRef={containerRef}
            edges={edges}
            onAddClick={(data) => {
              setAnchor({ x: data.x, y: data.y });
              setAddOpen(true);
            }}
          />
        </div>

        {/* Nodes laid out to mirror the image */}
        <div className="space-y-8 sm:space-y-10">
          {/* Row 1: CEO centered */}
          <div className="grid grid-cols-12">
            <div className="col-start-4 col-span-6 flex justify-center" data-node-id="1">
              <div className="chart-node relative w-[280px]">
                <EmployeeCard employee={employees[0]} />
              </div>
            </div>
          </div>

          {/* Row 2: three cards */}
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-4 flex justify-center" data-node-id="2">
              <div className="chart-node relative w-[280px]"><EmployeeCard employee={employees[1]} /></div>
            </div>
            <div className="col-span-4 flex justify-center" data-node-id="3">
              <div className="chart-node relative w-[280px]"><EmployeeCard employee={employees[2]} /></div>
            </div>
            <div className="col-span-4 flex justify-center" data-node-id="4">
              <div className="chart-node relative w-[280px]"><EmployeeCard employee={employees[3]} /></div>
            </div>
          </div>

          {/* Row 3: three cards with Tim David centered */}
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-4 flex justify-center" data-node-id="5">
              <div className="chart-node relative w-[280px]"><EmployeeCard employee={employees[4]} /></div>
            </div>
            <div className="col-span-4 flex justify-center" data-node-id="6">
              <div className="chart-node relative w-[280px]"><EmployeeCard employee={employees[5]} /></div>
            </div>
            <div className="col-span-4 flex justify-center" data-node-id="7">
              <div className="chart-node relative w-[280px]"><EmployeeCard employee={employees[6]} /></div>
            </div>
          </div>

          {/* Row 4: two cards under Tim David */}
          <div className="grid grid-cols-12 gap-4">
            <div className="col-start-3 col-span-3 flex justify-center" data-node-id="8">
              <div className="chart-node relative w-[280px]"><EmployeeCard employee={employees[7]} /></div>
            </div>
            <div className="col-start-7 col-span-3 flex justify-center" data-node-id="9">
              <div className="chart-node relative w-[280px]"><EmployeeCard employee={employees[8]} /></div>
            </div>
          </div>
        </div>

        {/* Popover: Add Member */}
        <AddMemberPopover
          anchor={anchor}
          open={addOpen}
          onClose={() => setAddOpen(false)}
          query={query}
          setQuery={setQuery}
          selected={selected}
          setSelected={setSelected}
        />
      </div>
    </div>
  );
}