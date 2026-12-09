import {
  type GigTickerEvent,
  gigTickerContent,
  shouldShowGigTicker,
  smallBusinessAwards,
} from '@/lib/site-content';

function formatGigTickerEvent(event: GigTickerEvent) {
  return event.message;
}

export function GigTicker() {
  if (!shouldShowGigTicker(gigTickerContent)) {
    return null;
  }

  const showAwards = smallBusinessAwards.enabled;
  const { events, eyebrow } = showAwards
    ? smallBusinessAwards
    : gigTickerContent;
  const eventSummaries = events
    .map(formatGigTickerEvent)
    .filter((summary) => summary.trim().length > 0);
  const marqueeText = eventSummaries.join(showAwards ? ' ' : '  •  ');

  return (
    <section
      aria-label={showAwards ? eyebrow : 'Upcoming in-store shows'}
      className={showAwards ? 'gig-ticker gig-ticker--awards' : 'gig-ticker'}
    >
      <span className="gig-ticker__eyebrow">{eyebrow}</span>
      {eventSummaries.length > 0 ? (
        <>
          <ul className="sr-only">
            {eventSummaries.map((summary) => (
              <li key={summary}>{summary}</li>
            ))}
          </ul>
          <div aria-hidden="true" className="gig-ticker__viewport">
            <div className="gig-ticker__track">
              <span className="gig-ticker__text">{marqueeText}</span>
              <span className="gig-ticker__text">{marqueeText}</span>
            </div>
          </div>
        </>
      ) : null}
      {showAwards ? (
        <a
          className="inline-flex min-h-9 shrink-0 items-center rounded-full border border-stone-400 px-3 text-sm font-bold hover:bg-stone-700"
          href={smallBusinessAwards.voteUrl}
        >
          Vote for us
        </a>
      ) : null}
    </section>
  );
}
