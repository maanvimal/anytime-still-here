import { useEffect, useRef, useState } from 'react';
import HeaderNav from './components/navigation/HeaderNav.jsx';
import HeroSection from './sections/HeroSection.jsx';
import FilmStageSection from './sections/FilmStageSection.jsx';
import BriefSection from './sections/BriefSection.jsx';
import InsightSection from './sections/InsightSection.jsx';
import ConceptSection from './sections/ConceptSection.jsx';
import CreativeDirectionSection from './sections/CreativeDirectionSection.jsx';
import StoryboardSection from './sections/StoryboardSection.jsx';
import ProductionSection from './sections/ProductionSection.jsx';
import ReflectionSection from './sections/ReflectionSection.jsx';
import SceneDetailModal from './components/storyboard/SceneDetailModal.jsx';
import { NAVIGATION_ITEMS, STORYBOARD_SCENES } from './data/filmConfig.js';
import {
  initSectionReveals,
  observeActiveSection,
  scrollToSection,
} from './animations/pageMotion.js';

/**
 * Main presentation shell for Phase 08 — Real Film Integration,
 * Dual-Format Video Exhibition & Storyboard Zoom Fix.
 */
function App() {
  const pageRef = useRef(null);
  const pulseTimerRef = useRef(null);
  const modalTriggerRef = useRef(null);
  const landscapeVideoRef = useRef(null);

  const [activeSection, setActiveSection] = useState('the-film');
  const [modalSceneId, setModalSceneId] = useState(null);
  const [stagePulse, setStagePulse] = useState(false);

  useEffect(() => {
    const cleanupReveals = initSectionReveals(pageRef.current);
    const cleanupActive = observeActiveSection(
      NAVIGATION_ITEMS.map((item) => item.id),
      setActiveSection
    );

    return () => {
      cleanupReveals();
      cleanupActive();
      if (pulseTimerRef.current) clearTimeout(pulseTimerRef.current);
    };
  }, []);

  // Scroll to the dual-format film stage & highlight without autoplaying sound
  const handleWatchFilm = () => {
    scrollToSection('the-film');
    setStagePulse(true);
    if (pulseTimerRef.current) clearTimeout(pulseTimerRef.current);
    pulseTimerRef.current = setTimeout(() => {
      setStagePulse(false);
    }, 2200);
    window.setTimeout(() => {
      landscapeVideoRef.current?.focus?.({ preventScroll: true });
    }, 550);
  };

  const handleOpenScene = (scene, triggerEl) => {
    modalTriggerRef.current = triggerEl ?? null;
    setModalSceneId(scene.id);
  };

  const handleOpenSceneById = (sceneId, triggerEl) => {
    const scene = STORYBOARD_SCENES.find((item) => item.id === sceneId);
    if (scene) {
      handleOpenScene(scene, triggerEl);
    }
  };

  return (
    <div ref={pageRef} className="presentation-shell">
      <HeaderNav activeSection={activeSection} />
      <main>
        <HeroSection onWatchFilm={handleWatchFilm} />
        <FilmStageSection
          stagePulse={stagePulse}
          landscapeVideoRef={landscapeVideoRef}
        />
        <BriefSection />
        <InsightSection onOpenSceneById={handleOpenSceneById} />
        <ConceptSection onWatchFilm={handleWatchFilm} />
        <CreativeDirectionSection onOpenSceneById={handleOpenSceneById} />
        <StoryboardSection
          selectedSceneId={modalSceneId}
          onOpenScene={handleOpenScene}
        />
        <ProductionSection />
        <ReflectionSection onWatchFilm={handleWatchFilm} />
      </main>

      <SceneDetailModal
        scenes={STORYBOARD_SCENES}
        activeSceneId={modalSceneId}
        onSelectScene={setModalSceneId}
        onClose={() => setModalSceneId(null)}
        returnFocusRef={modalTriggerRef}
      />
    </div>
  );
}

export default App;
