import { useEffect, useRef } from 'react';

/**
 * Atmospheric hero environment combining:
 * - Lazy-loaded vanilla Three.js "THE ALWAYS-ON WORLD" scene (when WebGL is available)
 * - Graceful CSS radial lighting + orbital ring fallback (when WebGL is unavailable or lost)
 */
function HeroAmbientLayer() {
  const ambientRef = useRef(null);
  const stageRef = useRef(null);

  useEffect(() => {
    const ambientEl = ambientRef.current;
    const container = stageRef.current;
    if (!ambientEl || !container) return undefined;

    let cancelled = false;
    let controller = null;

    import('../../three/heroAtmosphere.js')
      .then(({ createHeroAtmosphereController }) => {
        if (cancelled) return;
        controller = createHeroAtmosphereController(container, {
          onContextLost: () => {
            ambientEl.dataset.webglState = 'fallback';
          },
        });
        const mounted = controller.mount();
        ambientEl.dataset.webglState = mounted ? 'active' : 'fallback';
      })
      .catch(() => {
        if (!cancelled) {
          ambientEl.dataset.webglState = 'fallback';
        }
      });

    return () => {
      cancelled = true;
      controller?.dispose();
    };
  }, []);

  return (
    <div
      ref={ambientRef}
      className="hero-ambient"
      data-webgl-state="initializing"
      data-hero-parallax
      aria-hidden="true"
    >
      {/* Layered cinematic gradients & micro-grid (always active as depth base) */}
      <div className="hero-ambient__lighting" />
      <div className="hero-ambient__beam" />
      <div className="hero-ambient__grid" />

      {/* CSS Fallback orbital dial (visible seamlessly when WebGL is unavailable) */}
      <svg
        className="hero-ambient__dial"
        viewBox="0 0 800 800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="400"
          cy="400"
          r="338"
          stroke="rgba(244, 241, 234, 0.08)"
          strokeWidth="0.75"
        />
        <g data-ambient-ring>
          <circle
            cx="400"
            cy="400"
            r="278"
            stroke="rgba(47, 212, 140, 0.24)"
            strokeWidth="0.9"
            strokeDasharray="1 18"
          />
          <line
            x1="400"
            y1="112"
            x2="400"
            y2="132"
            stroke="rgba(102, 238, 179, 0.72)"
            strokeWidth="1.2"
          />
        </g>
        <g data-ambient-ring>
          <circle
            cx="400"
            cy="400"
            r="204"
            stroke="rgba(244, 241, 234, 0.12)"
            strokeWidth="0.75"
            strokeDasharray="240 1040"
          />
          <circle
            cx="604"
            cy="400"
            r="2.5"
            fill="rgba(102, 238, 179, 0.85)"
          />
        </g>
        <circle
          cx="400"
          cy="400"
          r="92"
          stroke="rgba(47, 212, 140, 0.14)"
          strokeWidth="0.75"
        />
      </svg>

      {/* Live Three.js mount point */}
      <div
        ref={stageRef}
        className="hero-ambient__three-slot"
        data-three-stage
      />

      {/* Left-weighted editorial scrim so typography stays crisp over WebGL */}
      <div className="hero-ambient__scrim" />
      <div className="hero-ambient__vignette" />
      <div className="hero-ambient__horizon" />
    </div>
  );
}

export default HeroAmbientLayer;
