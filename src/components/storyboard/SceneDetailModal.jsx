import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { animateModalSceneChange } from '../../animations/pageMotion.js';

/**
 * Expanded cinematic storyboard inspection modal.
 *
 * Uses object-fit: contain inside a viewport-bounded container so the complete
 * 16:9 frame — including upper head/composition areas — is always visible with
 * zero cropping. Optional zoom switches to scrollable full-scale inspection
 * anchored cleanly so the top of the frame is never clipped outside view.
 */
function SceneDetailModal({
  scenes,
  activeSceneId,
  onSelectScene,
  onClose,
  returnFocusRef,
}) {
  const closeButtonRef = useRef(null);
  const contentRef = useRef(null);
  const [zoomedSceneId, setZoomedSceneId] = useState(null);

  const isOpen = Boolean(activeSceneId);
  const activeIndex = scenes.findIndex((s) => s.id === activeSceneId);
  const scene = activeIndex >= 0 ? scenes[activeIndex] : null;
  const isZoomed = Boolean(scene && zoomedSceneId === scene.id);

  // Focus management & body scroll lock
  useEffect(() => {
    if (!isOpen) return undefined;

    const triggerEl = returnFocusRef?.current ?? null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      triggerEl?.focus?.();
    };
  }, [isOpen, returnFocusRef]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen || activeIndex < 0) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        if (zoomedSceneId) {
          setZoomedSceneId(null);
        } else {
          onClose();
        }
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        const nextIdx = (activeIndex + 1) % scenes.length;
        setZoomedSceneId(null);
        onSelectScene(scenes[nextIdx].id);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        const prevIdx = (activeIndex - 1 + scenes.length) % scenes.length;
        setZoomedSceneId(null);
        onSelectScene(scenes[prevIdx].id);
      } else if (event.key === 'Home') {
        event.preventDefault();
        setZoomedSceneId(null);
        onSelectScene(scenes[0].id);
      } else if (event.key === 'End') {
        event.preventDefault();
        setZoomedSceneId(null);
        onSelectScene(scenes[scenes.length - 1].id);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, activeIndex, scenes, zoomedSceneId, onSelectScene, onClose]);

  // Smooth GSAP transition when scene updates
  useEffect(() => {
    if (isOpen && scene) {
      animateModalSceneChange(contentRef.current);
    }
  }, [isOpen, scene]);

  if (!isOpen || !scene) return null;

  const prevScene = scenes[(activeIndex - 1 + scenes.length) % scenes.length];
  const nextScene = scenes[(activeIndex + 1) % scenes.length];

  const handleToggleZoom = () => {
    setZoomedSceneId((prev) => (prev === scene.id ? null : scene.id));
  };

  const handleSelectScene = (id) => {
    setZoomedSceneId(null);
    onSelectScene(id);
  };

  return (
    <div
      className="scene-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="scene-modal-title"
      aria-describedby="scene-modal-desc"
    >
      <div
        className="scene-modal__backdrop"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="scene-modal__dialog">
        <header className="scene-modal__header">
          <div className="scene-modal__meta-top">
            <span className="scene-modal__index">
              SCENE {scene.number} / {String(scenes.length).padStart(2, '0')}
            </span>
            <span className="scene-modal__sep" aria-hidden="true">·</span>
            <span className="scene-modal__time">
              {scene.timeLabel} ({scene.durationSeconds}s)
            </span>
            <span className="scene-modal__sep" aria-hidden="true">·</span>
            <span className="scene-modal__act">{scene.act}</span>
          </div>

          <div className="scene-modal__header-actions">
            <button
              type="button"
              className="scene-modal__zoom-btn"
              onClick={handleToggleZoom}
              aria-pressed={isZoomed}
              aria-label={isZoomed ? 'Fit full frame to view' : 'Zoom storyboard frame'}
            >
              {isZoomed ? (
                <ZoomOut size={15} strokeWidth={1.6} aria-hidden="true" />
              ) : (
                <ZoomIn size={15} strokeWidth={1.6} aria-hidden="true" />
              )}
              <span>{isZoomed ? 'FIT FRAME' : 'ZOOM'}</span>
            </button>

            <button
              ref={closeButtonRef}
              type="button"
              className="scene-modal__close"
              onClick={onClose}
              aria-label="Close expanded scene viewer"
            >
              <X size={18} strokeWidth={1.6} />
            </button>
          </div>
        </header>

        <div ref={contentRef} className="scene-modal__stage">
          <figure
            className={`scene-modal__figure ${isZoomed ? 'is-zoomed' : ''}`}
          >
            <img
              key={scene.id}
              src={scene.assetPath}
              alt={scene.alt}
              width={scene.width}
              height={scene.height}
              decoding="async"
              className="scene-modal__image"
              onClick={handleToggleZoom}
            />
          </figure>

          <div className="scene-modal__details">
            <div className="scene-modal__headline-block">
              <p className="scene-modal__env">
                {scene.environment} · {scene.character}
              </p>
              <h2 id="scene-modal-title" className="scene-modal__title">
                {scene.title}
              </h2>
            </div>

            <div className="scene-modal__copy-block">
              <p id="scene-modal-desc" className="scene-modal__description">
                {scene.description}
              </p>
              <blockquote className="scene-modal__vo">
                &ldquo;{scene.voiceover}&rdquo;
              </blockquote>
              <p className="scene-modal__framing">{scene.framing}</p>
            </div>
          </div>
        </div>

        <footer className="scene-modal__footer">
          <div className="scene-modal__nav-group">
            <button
              type="button"
              className="scene-modal__nav-btn"
              onClick={() => handleSelectScene(prevScene.id)}
              aria-label={`Previous scene: ${prevScene.number} ${prevScene.title}`}
            >
              <ChevronLeft size={16} strokeWidth={1.6} />
              <span>SC {prevScene.number}</span>
            </button>
            <button
              type="button"
              className="scene-modal__nav-btn"
              onClick={() => handleSelectScene(nextScene.id)}
              aria-label={`Next scene: ${nextScene.number} ${nextScene.title}`}
            >
              <span>SC {nextScene.number}</span>
              <ChevronRight size={16} strokeWidth={1.6} />
            </button>
          </div>

          <div
            className="scene-modal__strip"
            role="tablist"
            aria-label="Jump to storyboard scene"
          >
            {scenes.map((item) => {
              const active = item.id === scene.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`scene-modal__thumb ${active ? 'is-active' : ''}`}
                  onClick={() => handleSelectScene(item.id)}
                  aria-label={`Scene ${item.number}: ${item.title}`}
                >
                  <img
                    src={item.assetPath}
                    alt=""
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    decoding="async"
                  />
                  <span>{item.number}</span>
                </button>
              );
            })}
          </div>
        </footer>
      </div>
    </div>
  );
}

export default SceneDetailModal;
