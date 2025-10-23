import React from "react";
import EmployeesHeader from "@/components/employees/EmployeesHeader";
import EmployeesTabs from "@/components/employees/EmployeesTabs";
import EmployeesSearch from "@/components/employees/EmployeesSearch";
import OrgChartBoard from "@/components/employees/org/OrgChartBoard";

export const metadata = {
  title: "Employees",
};

export default function EmployeesPage() {
  return (
    <section className="space-y-6">
      <EmployeesHeader />
      <EmployeesTabs />
      <EmployeesSearch />
      <div className="rounded-2xl border border-accent bg-white p-4">
        <OrgChartBoard />
      </div>
    </section>
  );
}