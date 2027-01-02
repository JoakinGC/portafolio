import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import CanvasLoader from "../generic/Loader";

// Se monta cuando el modelo y las luces ya han cargado.
const Ready = ({ onReady }) => {
  useEffect(onReady, [onReady]);
  return null;
};

const SceneFrame = ({ children, ...canvasProps }) => {
  const [ready, setReady] = useState(false);
  const [onReady] = useState(() => () => setReady(true));

  return (
    <div className="relative w-full h-full">
      <Canvas {...canvasProps}>
        <Suspense fallback={null}>
          {children}
          <Ready onReady={onReady} />
        </Suspense>
      </Canvas>
      {!ready && <CanvasLoader />}
    </div>
  );
};

export default SceneFrame;
