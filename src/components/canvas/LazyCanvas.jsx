import { Suspense, useEffect, useRef, useState } from "react";

// Three.js solo se descarga y se monta cuando la escena está cerca de verse.
// En el servidor no se renderiza (equivale a dynamic + ssr: false en Next.js).
const LazyCanvas = ({ scene: Scene }) => {
  const ref = useRef(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: "800px 0px" }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="w-full h-full">
      {near && (
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      )}
    </div>
  );
};

export default LazyCanvas;
