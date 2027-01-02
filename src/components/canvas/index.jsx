"use client";

import { lazy } from "react";
import LazyCanvas from "./LazyCanvas";

const loadComputers = () => import("./Computers");
const Computers = lazy(loadComputers);
// Es la primera escena visible: se pide sin esperar a que React termine.
if (typeof window !== "undefined") loadComputers().catch(() => {});

const Earth = lazy(() => import("./Earth"));
const Stars = lazy(() => import("./Stars"));

export const ComputersCanvas = () => <LazyCanvas scene={Computers} />;
export const EarthCanvas = () => <LazyCanvas scene={Earth} />;
export const StarsCanvas = () => (
  <LazyCanvas scene={Stars} className="absolute inset-0 z-[-1]" />
);
