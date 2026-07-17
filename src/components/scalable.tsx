/**
 * Scalable — a generic scale-factor wrapper so any existing component
 * (chart, editfx stamp, structural diagram — anything authored at a fixed
 * internal size) can be dropped into a smaller or larger space without
 * redesigning its internals. Wrap it, pass a scale factor, done.
 *
 * This does NOT replace giving a component its own width/height props
 * where that's the more natural fit (charts below take explicit
 * width/height directly) — it's for the many components in this library
 * that don't (StampFlash, TallyBoard, etc.) and were never meant to need
 * resizing until now.
 */
import React from "react";
import type { Point } from "./modcontv2";

export const Scalable: React.FC<{
  /** Uniform scale factor — 1 = unchanged, 0.6 = 60% size, 1.4 = 140%. */
  scale: number;
  position: Point;
  children: React.ReactNode;
}> = ({ scale, position, children }) => (
  <div
    style={{
      position: "absolute",
      left: position.x,
      top: position.y,
      transform: `translate(-50%, -50%) scale(${scale})`,
    }}
  >
    {children}
  </div>
);
