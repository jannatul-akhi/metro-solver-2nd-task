import React from "react";

export const metadata = {
  title: "Time Tracking",
};

export default function TimeTrackingPage() {
  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-gray-900">Time Tracking</h1>
      </div>
      <div className="rounded-2xl border border-accent bg-white p-4">
        <p className="text-sm text-gray-600">
          This is a simple placeholder page for the Time Tracking feature.
          You can build out timers, logs, and reports here.
        </p>
      </div>
    </section>
  );
}