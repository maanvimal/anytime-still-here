import SectionHeader from '../components/presentation/SectionHeader.jsx';
import StoryboardCard from '../components/storyboard/StoryboardCard.jsx';
import { STORYBOARD_SCENES } from '../data/filmConfig.js';

function StoryboardSection({ selectedSceneId, onOpenScene }) {
  return (
    <section
      id="the-storyboard"
      className="editorial-section storyboard-section"
      data-reveal-section
      aria-labelledby="storyboard-heading"
    >
      <SectionHeader index="06" tag="THE STORYBOARD" />

      <div className="storyboard-intro">
        <div className="storyboard-intro__left">
          <h2 id="storyboard-heading" className="editorial-heading">
            Eight frames. Thirty exact seconds.
          </h2>
        </div>
        <p className="editorial-lead storyboard-intro__right">
          Behind-the-scenes creative development plates ordered along the
          locked 3 / 3 / 4 / 4 / 4 / 4 / 4 / 4 s story arc. Select any frame to
          inspect the complete uncropped 16:9 composition with keyboard
          navigation.
        </p>
      </div>

      <div className="storyboard-grid">
        {STORYBOARD_SCENES.map((scene) => (
          <StoryboardCard
            key={scene.id}
            scene={scene}
            isSelected={selectedSceneId === scene.id}
            onOpen={onOpenScene}
          />
        ))}
      </div>
    </section>
  );
}

export default StoryboardSection;
