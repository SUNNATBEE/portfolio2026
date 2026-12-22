export default function SectionHeading({
  eyebrow,
  title,
  className = 'mb-10',
}: {
  eyebrow: string;
  title: string;
  className?: string;
}) {
  // Last word gets the serif accent; the heading text itself stays unchanged.
  const cut = title.lastIndexOf(' ');
  const last = title.slice(cut + 1);

  return (
    <div className={className}>
      <p data-reveal="0" className="eyebrow mb-5">
        {eyebrow}
      </p>
      <h2 data-words className="section-title">
        {cut < 0 ? (
          title
        ) : (
          <>
            {title.slice(0, cut)}{' '}
            <span data-w={last} className="accent-word">
              {last}
            </span>
          </>
        )}
      </h2>
    </div>
  );
}
