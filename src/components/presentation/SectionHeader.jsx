/**
 * Three-part editorial section header inspired by the Phoenix reference:
 * Index numeral + uppercase micro label + tapering luminous horizontal rule.
 */
function SectionHeader({ index, tag }) {
  return (
    <header className="editorial-header">
      <span className="editorial-header__index">{index}</span>
      <span className="editorial-header__tag">{tag}</span>
      <span className="editorial-header__rule" aria-hidden="true" />
    </header>
  );
}

export default SectionHeader;
