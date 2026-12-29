import SectionHeader from '../components/presentation/SectionHeader.jsx';
import { PRODUCTION_CONTENT } from '../data/filmConfig.js';
import {
  TOOLCHAIN_CONFIRMED,
  TOOLCHAIN_PROPOSED,
  WORKFLOW_STEPS,
} from '../data/caseStudyData.js';

/**
 * Production Approach & Toolchain case-study section.
 * Clearly separates completed work from proposed full-production steps
 * and confirmed tools from proposed future tools.
 */
function ProductionSection() {
  return (
    <section
      id="production"
      className="editorial-section production-section"
      data-reveal-section
      aria-labelledby="production-heading"
    >
      <SectionHeader
        index={PRODUCTION_CONTENT.index}
        tag={PRODUCTION_CONTENT.tag}
      />

      <div className="case-intro">
        <h2 id="production-heading" className="editorial-heading">
          {PRODUCTION_CONTENT.heading}
        </h2>
        <p className="editorial-lead">{PRODUCTION_CONTENT.lead}</p>
      </div>

      {/* 7-Step Production Workflow */}
      <div className="workflow-block">
        <div className="workflow-block__head">
          <span className="case-sublabel">INTENDED PRODUCTION WORKFLOW</span>
          <span className="workflow-legend">
            <span className="status-tag status-tag--done">COMPLETED</span>
            <span className="status-tag status-tag--proposed">PROPOSED NEXT</span>
          </span>
        </div>

        <ol className="workflow-list">
          {WORKFLOW_STEPS.map((item) => (
            <li
              key={item.step}
              className={`workflow-row workflow-row--${item.status}`}
            >
              <span className="workflow-row__num">{item.step}</span>
              <div className="workflow-row__body">
                <div className="workflow-row__top">
                  <h3 className="workflow-row__title">{item.title}</h3>
                  <span
                    className={`status-tag ${
                      item.status === 'completed'
                        ? 'status-tag--done'
                        : 'status-tag--proposed'
                    }`}
                  >
                    {item.status === 'completed' ? 'COMPLETED' : 'PROPOSED'}
                  </span>
                </div>
                <p className="workflow-row__detail">{item.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* Toolchain Split: Confirmed vs Proposed */}
      <div className="toolchain-grid">
        <div className="toolchain-col">
          <div className="toolchain-col__header">
            <span className="case-sublabel">CONFIRMED TOOLCHAIN</span>
            <span className="status-tag status-tag--done">USED IN PROJECT</span>
          </div>
          <ul className="toolchain-list">
            {TOOLCHAIN_CONFIRMED.map((tool) => (
              <li key={tool.name} className="toolchain-item">
                <span className="toolchain-item__name">{tool.name}</span>
                <span className="toolchain-item__role">{tool.role}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="toolchain-col">
          <div className="toolchain-col__header">
            <span className="case-sublabel">FULL-PRODUCTION TOOLCHAIN</span>
            <span className="status-tag status-tag--proposed">PROPOSED</span>
          </div>
          <ul className="toolchain-list">
            {TOOLCHAIN_PROPOSED.map((tool) => (
              <li key={tool.name} className="toolchain-item">
                <span className="toolchain-item__name">{tool.name}</span>
                <span className="toolchain-item__role">{tool.role}</span>
              </li>
            ))}
          </ul>
          <p className="toolchain-note">
            Note: Both finished 30-second MP4 campaign masters (1920 × 1080
            landscape and 1080 × 1920 portrait, H.264 with embedded stereo AAC
            audio) are integrated above. The eight-frame storyboard remains
            presented below as behind-the-scenes creative development.
          </p>
        </div>
      </div>
    </section>
  );
}

export default ProductionSection;
