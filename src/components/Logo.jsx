export default function Logo({ as: Tag = 'span' }) {
  return (
    <>
      <Tag className="logo__name">WILLIAM J. FERLAND<span className="logo__dot">.</span></Tag>
      <Tag className="logo__tag">Investigations · California</Tag>
    </>
  );
}
