"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Logo from "@/components/shared/Logo";
import { FiHome, FiClock, FiUsers, FiCalendar, FiBarChart2, FiMessageSquare, FiSettings, FiBookOpen, FiLayers } from "react-icons/fi";
import { FaChevronRight } from "react-icons/fa";
import { IoMdLogOut } from "react-icons/io";

const SIDEBAR_WIDTH = 240; // px
const SIDEBAR_WIDTH_COLLAPSED = 64; // px
const TOPBAR_HEIGHT = 64; // px

type NavItem = { label: string; href: string; Icon: React.ComponentType<{ className?: string; size?: number }> };

const navItems: NavItem[] = [
  { label: "Dashboard", href: "/", Icon: FiHome },
  { label: "Time Tracking", href: "/time-tracking", Icon: FiClock },
  { label: "Meeting", href: "/meeting", Icon: FiLayers },
  { label: "Employees", href: "/employees", Icon: FiUsers },
  { label: "Company Statistic", href: "/company-stat", Icon: FiBarChart2 },
  { label: "Recruitment", href: "/recruitment", Icon: FiUsers },
  { label: "Messages", href: "/messages", Icon: FiMessageSquare },
  { label: "Task", href: "/task", Icon: FiLayers },
  { label: "Calendar", href: "/calendar", Icon: FiCalendar },
  { label: "Project Collaboration", href: "/projects", Icon: FiLayers },
  { label: "HMRC", href: "/hmrc", Icon: FiBookOpen },
  { label: "NewsFeed", href: "/news", Icon: FiBookOpen },
  { label: "Course", href: "/course", Icon: FiBookOpen },
  { label: "Policies", href: "/policies", Icon: FiBookOpen },
  { label: "Metro Assistant", href: "/assistant", Icon: FiMessageSquare },
  { label: "Setting", href: "/setting", Icon: FiSettings },
];

export default function Sidebar() {
  const [openMobile, setOpenMobile] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handler = () => setOpenMobile((o) => !o);
    window.addEventListener("sidebar-toggle", handler as EventListener);
    return () => window.removeEventListener("sidebar-toggle", handler as EventListener);
  }, []);

  // Keep a CSS variable in sync for layout/Navbar offsets
  useEffect(() => {
    const width = collapsed ? `${SIDEBAR_WIDTH_COLLAPSED}px` : `${SIDEBAR_WIDTH}px`;
    document.documentElement.style.setProperty("--sidebar-width", width);
  }, [collapsed]);

  const content = (
    <div className="flex h-full flex-col">
      <div className={`h-[${TOPBAR_HEIGHT}px] flex items-center px-4 border-b border-gray-200 justify-between`}>
        {collapsed ? (
          <Image
            src="/images/logo-icon.png"
            alt="Metro logo icon"
            width={28}
            height={28}
            className="w-7 h-7 cursor-pointer"
            onClick={() => setCollapsed(false)}
          />
        ) : (
          <Logo />
        )}
        {!collapsed && (
          <button
            aria-label="Collapse sidebar"
            className="bg-black w-6 h-6 rounded-[6px] flex items-center justify-center cursor-pointer"
            onClick={() => setCollapsed(true)}
          >
            <FaChevronRight className="text-white" />
          </button>
        )}
      </div>
      <nav className="flex-1 overflow-y-auto px-2 py-3">
        <ul className="space-y-1">
          {navItems.map(({ label, href, Icon }) => {
            const isActive = pathname === href || (href !== "/" && pathname.startsWith(href));
            return (
              <li key={label}>
                <Link
                  href={href}
                  className={`${
                    isActive
                      ? "text-white bg-[linear-gradient(181.5deg,_#6331F1_0.44%,_#6331F1_55.78%,_#6D43E4_72.02%,_#9F63FF_104.85%)]"
                      : "text-gray-700 hover:bg-gray-100"
                  } flex items-center ${collapsed ? "justify-center" : "gap-3"} rounded-[10px] px-3 py-2 text-sm`}
                >
                  <Icon size={collapsed ? 22 : undefined} className={`${isActive ? "text-white" : "text-gray-500"}`} />
                  {!collapsed && <span className="flex-1">{label}</span>}
                  
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <Link  href="/logout" className="px-6 py-3 text-sm flex items-center justify-start gap-2"><IoMdLogOut /> Logout</Link>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className={`hidden lg:block fixed left-0 top-0 h-screen w-[var(--sidebar-width)] border-r border-gray-200 bg-white shadow-sm`}
      >
        {content}
      </aside>

      {/* Mobile off-canvas */}
      <div className={`lg:hidden fixed inset-0 z-40 ${openMobile ? "" : "pointer-events-none"}`}>
        {/* backdrop */}
        <div
          className={`absolute inset-0 bg-black/30 transition-opacity ${openMobile ? "opacity-100" : "opacity-0"}`}
          onClick={() => setOpenMobile(false)}
        />
        <aside
          className={`absolute left-0 top-0 h-full w-[${SIDEBAR_WIDTH}px] bg-white border-r border-gray-200 shadow-xl transform transition-transform ${openMobile ? "translate-x-0" : "-translate-x-full"}`}
        >
          {content}
        </aside>
      </div>
    </>
  );
}