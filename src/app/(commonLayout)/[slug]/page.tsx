import React from "react";

export default async function DynamicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const title = slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-gray-900">{title}</h1>
      </div>
      <div className="rounded-2xl border border-accent bg-white p-4">
        <p className="text-sm text-gray-600">
          This is a simple placeholder page for the {title} feature.
          You can build out specific modules and UI here.
        </p>
      </div>
    </section>
  );
}