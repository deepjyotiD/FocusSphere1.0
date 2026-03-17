import { useRef, useState, useCallback } from 'react';
import { Canvas } from '@react-three/fiber';
import { FocusSphere } from './FocusSphere';

/**
 * Wraps the R3F Canvas.
 * Tracks pointer position over the canvas and converts it to
 * normalised [-1, 1] coordinates for the sphere magnet effect.
 * On touch devices, magnet is disabled (coordinates stay 0,0).
 */
export function SceneCanvas() {
  const canvasRef       = useRef(null);
  const [magnet, setMagnet] = useState({ x: 0, y: 0 });
  const isMobile        = 'ontouchstart' in window;

  const handlePointerMove = useCallback((e) => {
    if (isMobile || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const nx   =  ((e.clientX - rect.left)  / rect.width  - 0.5) * 2;
    const ny   = -((e.clientY - rect.top)   / rect.height - 0.5) * 2;
    setMagnet({ x: nx, y: ny });
  }, [isMobile]);

  const handlePointerLeave = useCallback(() => {
    setMagnet({ x: 0, y: 0 });
  }, []);

  return (
    <div
      ref={canvasRef}
      style={{ position: 'absolute', inset: 0 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <Canvas
        camera={{ position: [0, 0, 4.5], fov: 55, near: 0.1, far: 100 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
        dpr={[1, 2]}
      >
        <FocusSphere magnetX={magnet.x} magnetY={magnet.y} />
      </Canvas>
    </div>
  );
}
