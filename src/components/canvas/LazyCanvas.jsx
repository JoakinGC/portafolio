"use client";

import { Component, Suspense, useEffect, useRef, useState } from "react";

/* Si falla la descarga o no hay WebGL, la página sigue funcionando sin la escena */
class SceneBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/* Descarga y monta la escena 3D solo cuando está a punto de verse.
   En el servidor no se renderiza (como dynamic + ssr: false en Next.js) */
const LazyCanvas = ({ scene: Scene, className = "w-full h-full" }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "800px 0px" }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      {visible && (
        <SceneBoundary>
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </SceneBoundary>
      )}
    </div>
  );
};

export default LazyCanvas;
