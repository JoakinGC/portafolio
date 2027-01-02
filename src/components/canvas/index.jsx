import { lazy } from "react";
import LazyCanvas from "./LazyCanvas";

const Earth = lazy(() => import("./Earth"));
const Computers = lazy(() => import("./Computers"));
const Stars = lazy(() => import("./Stars"));

export const EarthCanvas = () => <LazyCanvas scene={Earth} />;
export const ComputersCanvas = () => <LazyCanvas scene={Computers} />;
export const StarsCanvas = () => <LazyCanvas scene={Stars} />;
