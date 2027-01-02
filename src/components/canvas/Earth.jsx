import { OrbitControls, Preload, useGLTF,Environment  } from "@react-three/drei";

import SceneFrame from "./SceneFrame";

const Earth = () => {
  const earth = useGLTF("/models/kamisama.glb");

  return (
    <primitive object={earth.scene} scale={2.5} position-y={0} rotation-y={0} />
  );
};

const EarthCanvas = () => {
  return (
    <SceneFrame
      shadows
      frameloop='demand'
      dpr={[1, 2]}
      gl={{ preserveDrawingBuffer: true }}
      camera={{
        fov: 45,
        near: 0.1,
        far: 200,
        position: [-4, 3, 6],
      }}
    >
      <OrbitControls
        autoRotate
        enableZoom={false}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 2}
      />
      <ambientLight intensity={0.7} />
       <directionalLight position={[5, 10, 5]} intensity={2} castShadow />
      <pointLight position={[-3, 2, 4]} intensity={1.5} decay={2} />
       <Environment files="/env/sunset.hdr" /> 
      <Earth />

      <Preload all />
    </SceneFrame>
  );
};

export default EarthCanvas;
