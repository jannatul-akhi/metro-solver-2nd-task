"use client";
import React, { useEffect, useState } from "react";

interface Props {
  containerRef?: React.RefObject<HTMLDivElement | null>;
  edges: Array<[string, string]>; // parentId -> childId
  onAddClick?: (payload: { x: number; y: number; color: string; nodeId?: string; type: "parent" | "leaf" }) => void;
}

interface Point { x: number; y: number }

// Compute bottom center (parent) and top center (child) using the inner chart-node container
const getAnchors = (parentWrap: HTMLElement, childWrap: HTMLElement, container: HTMLElement) => {
  const parentEl = (parentWrap.querySelector(".chart-node") as HTMLElement) || parentWrap;
  const childEl = (childWrap.querySelector(".chart-node") as HTMLElement) || childWrap;

  const cRect = container.getBoundingClientRect();
  const pRect = parentEl.getBoundingClientRect();
  const chRect = childEl.getBoundingClientRect();

  const parent: Point = { x: pRect.left - cRect.left + pRect.width / 2, y: pRect.top - cRect.top + pRect.height };
  const child: Point = { x: chRect.left - cRect.left + chRect.width / 2, y: chRect.top - cRect.top };
  return { parent, child };
};

export default function OrgChartLines({ containerRef, edges, onAddClick }: Props) {
  const [paths, setPaths] = useState<string[]>([]);
  const [dims, setDims] = useState<{ width: number; height: number }>({ width: 0, height: 0 });
  const [markers, setMarkers] = useState<Array<{ x: number; y: number; color: string; nodeId?: string; type: "parent" | "leaf" }>>([]);

  useEffect(() => {
    const container = containerRef?.current;
    if (!container) return;

    // Observe size changes to keep SVG sized correctly
    const ro = new ResizeObserver(() => {
      setDims({ width: container.clientWidth, height: container.clientHeight });
      const ev = new Event("recalc-lines");
      container.dispatchEvent(ev);
    });
    ro.observe(container);
    // Initial set
    setDims({ width: container.clientWidth, height: container.clientHeight });
    return () => ro.disconnect();
  }, [containerRef]);

  useEffect(() => {
    const container = containerRef?.current;
    if (!container) return;

    const recalc = () => {
      const newPaths: string[] = [];
      const newMarkers: Array<{ x: number; y: number; color: string; nodeId?: string; type: "parent" | "leaf" }> = [];

      // draw connector paths
      edges.forEach(([p, c]) => {
        const parentWrap = container.querySelector(`[data-node-id="${p}"]`) as HTMLElement | null;
        const childWrap = container.querySelector(`[data-node-id="${c}"]`) as HTMLElement | null;
        if (!parentWrap || !childWrap) return;
        const { parent, child } = getAnchors(parentWrap, childWrap, container);
        const midY = Math.round((parent.y + child.y) / 2); // center between rows for cleaner look
        const d = `M ${parent.x} ${parent.y} L ${parent.x} ${midY} L ${child.x} ${midY} L ${child.x} ${child.y}`;
        newPaths.push(d);
        // purple marker slightly above intersection for visual alignment
        newMarkers.push({ x: parent.x, y: midY - 10, color: "#6331F1", nodeId: p, type: "parent" });
      });

      // gray markers under leaf nodes
      const parentSet = new Set(edges.map(([p]) => p));
      const childSet = new Set(edges.map(([_, c]) => c));
      Array.from(childSet).forEach((cid) => {
        if (parentSet.has(cid)) return; // skip non-leaves
        const nodeWrap = container.querySelector(`[data-node-id="${cid}"]`) as HTMLElement | null;
        if (!nodeWrap) return;
        const nodeEl = (nodeWrap.querySelector(".chart-node") as HTMLElement) || nodeWrap;
        const cRect = container.getBoundingClientRect();
        const nRect = nodeEl.getBoundingClientRect();
        const x = nRect.left - cRect.left + nRect.width / 2;
        const y = nRect.top - cRect.top + nRect.height + 16; // slightly below card
        newMarkers.push({ x, y, color: "#9CA3AF", nodeId: cid, type: "leaf" }); // gray-400
      });

      setPaths(newPaths);
      setMarkers(newMarkers);
    };

    recalc();
    const handler = () => recalc();
    window.addEventListener("resize", handler);
    container.addEventListener("recalc-lines", handler as EventListener);
    return () => {
      window.removeEventListener("resize", handler);
      container.removeEventListener("recalc-lines", handler as EventListener);
    };
  }, [containerRef, edges]);

  return (
    <svg className="absolute inset-0" width={dims.width} height={dims.height} style={{ pointerEvents: "none" }}>
      {paths.map((d, idx) => (
        <path
          key={idx}
          d={d}
          stroke="#d1d5db" // gray-300
          strokeWidth={2}
          fill="none"
          strokeDasharray="4 6"
          strokeLinecap="round"
        />
      ))}

      {markers.map((m, idx) => (
        <g key={`m-${idx}`} style={{ pointerEvents: "auto", cursor: "pointer" }}
           onClick={() => onAddClick?.({ x: m.x, y: m.y, color: m.color, nodeId: m.nodeId, type: m.type })}
        >
          <circle cx={m.x} cy={m.y} r={8} fill={m.color} />
          <path d={`M ${m.x - 2} ${m.y} L ${m.x + 2} ${m.y}`} stroke="#ffffff" strokeWidth={2} strokeLinecap="round" />
          <path d={`M ${m.x} ${m.y - 2} L ${m.x} ${m.y + 2}`} stroke="#ffffff" strokeWidth={2} strokeLinecap="round" />
        </g>
      ))}
    </svg>
  );
}