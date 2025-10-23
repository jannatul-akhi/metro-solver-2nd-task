import React from "react";
import Sidebar from "@/components/shared/Sidebar/Sidebar";
import Navbar from "@/components/shared/Navbar/Navbar";

export default function CommonLayout({ children }: { children: React.ReactNode }) {
  return (
    <section>
      <Sidebar />
      <Navbar />
      <main className="pt-[64px] lg:[padding-left:var(--sidebar-width)]">
        <div className="mx-auto max-w-7xl px-4 py-6 space-y-6">
          {children}
        </div>
      </main>
    </section>
  );
}
