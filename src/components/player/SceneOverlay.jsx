/**
 * Restrained scene-specific atmosphere & editorial slate overlay rendered
 * inside the 16:9 film frame. Enhances readability without visual noise.
 */
function SceneOverlay({ scene, status, isPlaying }) {
  if (!scene) return null;

  return (
    <>
      <div
        className={`player-overlay-grade player-overlay-grade--${scene.tone}`}
        aria-hidden="true"
      />
      <div className="player-overlay-vignette" aria-hidden="true" />

      {/* Subtle emerald horizon echo on Scene 03 & Scene 08 */}
      {(scene.number === '03' || scene.number === '08') && (
        <div
          className={`player-emerald-pulse ${isPlaying ? 'is-live' : ''}`}
          aria-hidden="true"
        />
      )}

      {/* Discreet corner scene indicator while screening */}
      {status !== 'idle' && status !== 'completed' && (
        <div className="player-slate-top" aria-hidden="true">
          <span className="player-slate-chip">
            <span
              className={`player-slate-dot ${isPlaying ? 'is-playing' : ''}`}
            />
            <span>
              SC {scene.number} · {scene.title.toUpperCase()}
            </span>
          </span>
          <span className="player-slate-env">{scene.environment}</span>
        </div>
      )}
    </>
  );
}

export default SceneOverlay;
