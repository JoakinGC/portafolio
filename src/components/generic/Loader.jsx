// HTML normal sobre el canvas: <Html> de drei falla al desmontarse con React 19.
const CanvasLoader = () => (
  <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
    <span className="canvas-loader"></span>
  </div>
);

export default CanvasLoader;
