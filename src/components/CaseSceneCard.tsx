import { ArrowUpRight, CheckCircle2, Lock, PauseCircle } from 'lucide-react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type CaseFile, content } from '../content';

interface CaseSceneCardProps {
  caseItem: CaseFile;
  isUnlocked: boolean;
  onScrollToCase?: (id: string) => void;
}

export function SealedOverviewCard({
  caseItem,
  isUnlocked,
  onScrollToCase,
}: CaseSceneCardProps) {
  const isDarkUnlocked = isUnlocked && caseItem.isPausedCase;

  return (
    <a
      href={`#${caseItem.id}`}
      onClick={(e) => {
        if (onScrollToCase) {
          e.preventDefault();
          onScrollToCase(caseItem.id);
        }
      }}
      className="group relative flex flex-col justify-between rounded-2xl p-5 transition-colors duration-300"
      style={{
        backgroundColor: isDarkUnlocked ? 'var(--dark-card)' : 'var(--card)',
        border: isDarkUnlocked
          ? '1px solid rgba(255, 255, 255, 0.12)'
          : '1px solid var(--card-border)',
        color: isDarkUnlocked ? '#F5F5F5' : 'var(--text)',
      }}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span
            className="text-[11px] font-medium uppercase tracking-[0.2em]"
            style={{
              color: isDarkUnlocked ? '#B8C0C8' : 'var(--muted)',
            }}
          >
            {caseItem.number} · {caseItem.timeframe}
          </span>

          <span
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em]"
            style={{
              backgroundColor: !isUnlocked
                ? 'rgba(10, 10, 10, 0.06)'
                : caseItem.isPausedCase
                  ? 'var(--blue-bright)'
                  : 'rgba(32, 78, 198, 0.12)',
              color: !isUnlocked
                ? 'var(--muted)'
                : caseItem.isPausedCase
                  ? '#FFFFFF'
                  : 'var(--blue)',
            }}
          >
            {!isUnlocked ? (
              <>
                <Lock className="h-3 w-3" aria-hidden="true" />
                <span>{content.casesSection.sealedBadge}</span>
              </>
            ) : caseItem.isPausedCase ? (
              <>
                <PauseCircle className="h-3 w-3" aria-hidden="true" />
                <span>{content.casesSection.pausedBadge}</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                <span>{content.casesSection.unlockedBadge}</span>
              </>
            )}
          </span>
        </div>

        {/* Title: real text stays in DOM; visually redacted/blurred until unlocked */}
        <div className="relative mt-4">
          <h3
            className={`font-display text-lg font-bold tracking-tight transition-all duration-500 ${
              isUnlocked ? 'blur-0 opacity-100' : 'select-none blur-[6px] opacity-65'
            }`}
          >
            {caseItem.title}
          </h3>
          {!isUnlocked && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-1 left-0 w-3/4 rounded bg-[var(--text)]/15"
            />
          )}
        </div>
      </div>

      {/* Metric preview: real text stays in DOM; visually blurred until unlocked */}
      <div className="relative mt-5 pt-4" style={{ borderTop: isDarkUnlocked ? '1px solid rgba(255,255,255,0.12)' : '1px solid var(--card-border)' }}>
        <p
          className={`font-display text-xl font-bold transition-all duration-500 ${
            isUnlocked ? 'blur-0 opacity-100' : 'select-none blur-[6px] opacity-60'
          }`}
          style={{
            color: isDarkUnlocked
              ? '#FFFFFF'
              : isUnlocked
                ? 'var(--blue)'
                : 'var(--text)',
          }}
        >
          {caseItem.metricValue}
        </p>
        {!isUnlocked && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1 left-0 h-5 w-1/2 rounded bg-[var(--text)]/15"
          />
        )}
      </div>
    </a>
  );
}

export function CaseSceneCard({
  caseItem,
  isUnlocked,
}: Omit<CaseSceneCardProps, 'onScrollToCase'>) {
  const isDark = Boolean(caseItem.isPausedCase);
  const isSage = caseItem.id === 'case-02';
  const hasProofLink = Boolean(caseItem.proofLink.trim());
  const hasPhotos = caseItem.images.length > 0;

  const leftColPhotos = caseItem.images.filter((_, idx) => idx % 2 === 0);
  const rightColPhotos = caseItem.images.filter((_, idx) => idx % 2 === 1);

  return (
    <article
      id={caseItem.id}
      data-case-scene={caseItem.id}
      aria-labelledby={`${caseItem.id}-title`}
      className="case-scene relative rounded-3xl p-6 sm:p-8 lg:p-10"
      style={{
        backgroundColor: isDark ? 'var(--dark-card)' : 'var(--card)',
        border: isDark
          ? '1px solid rgba(255, 255, 255, 0.12)'
          : '1px solid var(--card-border)',
        color: isDark ? '#F5F5F5' : 'var(--text)',
      }}
    >
      {/* Top Meta Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <span
            className="text-xs font-medium uppercase tracking-[0.2em]"
            style={{ color: isDark ? '#B8C0C8' : 'var(--muted)' }}
          >
            {caseItem.number} · {caseItem.timeframe}
          </span>

          {caseItem.isPausedCase && (
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-white transition-opacity duration-500 ${
                isUnlocked ? 'opacity-100' : 'opacity-0'
              }`}
              aria-hidden={!isUnlocked}
              style={{ backgroundColor: 'var(--blue-bright)' }}
            >
              <PauseCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{content.casesSection.teaserAnswerLabel}</span>
            </span>
          )}
        </div>

        <span
          className="case-status-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em]"
          style={{
            backgroundColor: !isUnlocked
              ? isDark
                ? 'rgba(255, 255, 255, 0.08)'
                : 'rgba(10, 10, 10, 0.06)'
              : isDark
                ? 'rgba(43, 93, 224, 0.24)'
                : 'rgba(32, 78, 198, 0.12)',
            color: !isUnlocked
              ? isDark
                ? '#B8C0C8'
                : 'var(--muted)'
              : isDark
                ? '#DCE6FF'
                : 'var(--blue)',
          }}
        >
          {isUnlocked ? (
            <>
              {caseItem.isPausedCase ? (
                <PauseCircle className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>
                {caseItem.isPausedCase
                  ? content.casesSection.pausedBadge
                  : content.casesSection.unlockedBadge}
              </span>
            </>
          ) : (
            <>
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{content.casesSection.sealedBadge}</span>
            </>
          )}
        </span>
      </div>

      {/* Main Content Grid */}
      <div
        className={`mt-6 grid grid-cols-1 gap-8 ${
          hasPhotos ? 'lg:grid-cols-12 lg:items-start lg:gap-10' : 'lg:grid-cols-12 lg:gap-10'
        }`}
      >
        {/* Narrative + Steps + Honesty + Proof */}
        <div className={hasPhotos ? 'lg:col-span-6' : 'lg:col-span-7'}>
          <div className="relative inline-block">
            <h3
              id={`${caseItem.id}-title`}
              className={`font-display text-2xl font-bold tracking-tight transition-all duration-500 sm:text-3xl ${
                isUnlocked ? 'blur-0 opacity-100' : 'select-none blur-[5px] opacity-60'
              }`}
            >
              {caseItem.title}
            </h3>
            <span
              aria-hidden="true"
              className="case-redact-bar pointer-events-none absolute inset-0 origin-right rounded-md"
              style={{
                backgroundColor: isDark ? '#2A3138' : '#D6D6D6',
              }}
            />
          </div>

          <p
            className="mt-3 text-lg font-medium leading-snug sm:text-xl"
            style={{ color: isDark ? '#E8ECF0' : 'var(--text)' }}
          >
            {caseItem.headline}
          </p>

          {/* Metric Panel */}
          <div
            className="mt-6 rounded-2xl p-5"
            style={{
              backgroundColor: isDark
                ? 'rgba(255, 255, 255, 0.05)'
                : isSage
                  ? 'var(--sage)'
                  : 'var(--bg-light)',
              border: isDark
                ? '1px solid rgba(255, 255, 255, 0.1)'
                : isSage
                  ? '1px solid rgba(10, 10, 10, 0.12)'
                  : '1px solid var(--card-border)',
            }}
          >
            <div className="relative inline-block">
              {/* Real metric always in DOM for screen readers & inspection */}
              <span className="sr-only">{caseItem.metricValue}</span>
              <span
                aria-hidden="true"
                data-metric-display={caseItem.id}
                className={`font-display block text-3xl font-bold tracking-tight sm:text-4xl ${
                  isUnlocked ? 'blur-0 opacity-100' : 'select-none blur-[6px] opacity-60'
                }`}
                style={{
                  color: isDark
                    ? '#FFFFFF'
                    : isSage
                      ? 'var(--text)'
                      : 'var(--blue)',
                }}
              >
                {caseItem.metricValue}
              </span>
              <span
                aria-hidden="true"
                className="case-redact-bar pointer-events-none absolute inset-0 origin-right rounded-md"
                style={{
                  backgroundColor: isDark
                    ? '#2A3138'
                    : isSage
                      ? '#8B9484'
                      : '#D6D6D6',
                }}
              />
            </div>

            <p
              className="mt-2 text-sm font-medium"
              style={{
                color: isDark
                  ? '#B8C0C8'
                  : isSage
                    ? 'var(--text)'
                    : 'var(--muted)',
              }}
            >
              {caseItem.metricLabel}
            </p>
          </div>

          {/* 3 Steps */}
          <ol className="mt-6 space-y-3">
            {caseItem.steps.map((step, index) => (
              <li
                key={step}
                className="case-step flex items-start gap-3.5 rounded-xl p-3.5"
                style={{
                  backgroundColor: isDark
                    ? 'rgba(255, 255, 255, 0.04)'
                    : 'var(--bg-light)',
                  border: isDark
                    ? '1px solid rgba(255, 255, 255, 0.08)'
                    : '1px solid var(--card-border)',
                }}
              >
                <span
                  className="font-display mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold"
                  style={{
                    backgroundColor: isDark
                      ? 'var(--blue-bright)'
                      : 'var(--blue)',
                    color: '#FFFFFF',
                  }}
                >
                  {index + 1}
                </span>
                <span
                  className="text-sm leading-relaxed sm:text-base"
                  style={{ color: isDark ? '#E8ECF0' : 'var(--text)' }}
                >
                  {step}
                </span>
              </li>
            ))}
          </ol>

          {/* Honesty Note + Teaser Answer */}
          <div
            className="case-footer mt-6 rounded-2xl p-4"
            style={{
              backgroundColor: isDark
                ? 'rgba(43, 93, 224, 0.14)'
                : 'rgba(10, 10, 10, 0.035)',
              border: isDark
                ? '1px solid rgba(43, 93, 224, 0.4)'
                : '1px solid var(--card-border)',
            }}
          >
            <p
              className="text-[11px] font-medium uppercase tracking-[0.18em]"
              style={{ color: isDark ? '#DCE6FF' : 'var(--muted)' }}
            >
              {caseItem.isPausedCase
                ? content.casesSection.teaserAnswerLabel
                : content.casesSection.honestyLabel}
            </p>
            <p
              className="mt-1.5 text-sm leading-relaxed"
              style={{ color: isDark ? '#F5F5F5' : 'var(--text)' }}
            >
              {caseItem.honestyNote}
            </p>
            {caseItem.teaserAnswer && (
              <p
                className="mt-2 text-sm leading-relaxed"
                style={{ color: '#DCE6FF' }}
              >
                {caseItem.teaserAnswer}
              </p>
            )}
          </div>

          {/* Proof Button (hidden if link is empty) */}
          {hasProofLink && (
            <div className="case-footer mt-6">
              <a
                href={caseItem.proofLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-white shadow-sm transition-colors"
                style={{
                  backgroundColor: isDark ? 'var(--blue-bright)' : 'var(--blue)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = isDark
                    ? 'var(--blue)'
                    : 'var(--blue-bright)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = isDark
                    ? 'var(--blue-bright)'
                    : 'var(--blue)';
                }}
              >
                <span>{caseItem.proofLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>

        {/* Right Side: Case 01 Staggered Two-Column Photo Grid OR Context Panel for Cases 02 & 03 */}
        {hasPhotos ? (
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {/* Left photo column */}
              <div className="case-photo-col-a flex flex-col gap-3 sm:gap-4">
                {leftColPhotos.map((photo) => (
                  <figure
                    key={photo.src}
                    className="overflow-hidden rounded-2xl"
                    style={{
                      backgroundColor: 'var(--bg)',
                      border: '1px solid var(--card-border)',
                    }}
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      decoding="async"
                      onLoad={() => ScrollTrigger.refresh()}
                      className="block aspect-[4/3] w-full object-cover"
                    />
                  </figure>
                ))}
              </div>

              {/* Right photo column, staggered downward */}
              <div className="case-photo-col-b flex flex-col gap-3 pt-6 sm:gap-4 sm:pt-10">
                {rightColPhotos.map((photo) => (
                  <figure
                    key={photo.src}
                    className="overflow-hidden rounded-2xl"
                    style={{
                      backgroundColor: 'var(--bg)',
                      border: '1px solid var(--card-border)',
                    }}
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      decoding="async"
                      onLoad={() => ScrollTrigger.refresh()}
                      className="block aspect-[4/3] w-full object-cover"
                    />
                  </figure>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="lg:col-span-5">
            <div
              className="rounded-2xl p-6"
              style={{
                backgroundColor: isDark
                  ? 'rgba(255, 255, 255, 0.03)'
                  : 'var(--bg-light)',
                border: isDark
                  ? '1px solid rgba(255, 255, 255, 0.08)'
                  : '1px solid var(--card-border)',
              }}
            >
              <p
                className="text-[11px] font-medium uppercase tracking-[0.2em]"
                style={{ color: isDark ? '#B8C0C8' : 'var(--muted)' }}
              >
                {caseItem.number} · {caseItem.title}
              </p>

              <dl className="mt-5 space-y-4">
                <div
                  className="pb-4"
                  style={{
                    borderBottom: isDark
                      ? '1px solid rgba(255, 255, 255, 0.08)'
                      : '1px solid var(--card-border)',
                  }}
                >
                  <dt
                    className="text-xs font-medium uppercase tracking-[0.14em]"
                    style={{ color: isDark ? '#B8C0C8' : 'var(--muted)' }}
                  >
                    Status
                  </dt>
                  <dd className="font-display mt-1 text-base font-bold">
                    {caseItem.isPausedCase
                      ? 'Paused after field testing'
                      : 'Active since 2024'}
                  </dd>
                </div>

                <div
                  className="pb-4"
                  style={{
                    borderBottom: isDark
                      ? '1px solid rgba(255, 255, 255, 0.08)'
                      : '1px solid var(--card-border)',
                  }}
                >
                  <dt
                    className="text-xs font-medium uppercase tracking-[0.14em]"
                    style={{ color: isDark ? '#B8C0C8' : 'var(--muted)' }}
                  >
                    Measured signal
                  </dt>
                  <dd className="font-display mt-1 text-base font-bold">
                    {caseItem.metricValue}
                  </dd>
                </div>

                <div>
                  <dt
                    className="text-xs font-medium uppercase tracking-[0.14em]"
                    style={{ color: isDark ? '#B8C0C8' : 'var(--muted)' }}
                  >
                    {caseItem.isPausedCase ? 'Lesson logged' : 'Live scope'}
                  </dt>
                  <dd
                    className="mt-1 text-sm leading-relaxed"
                    style={{ color: isDark ? '#E8ECF0' : 'var(--muted)' }}
                  >
                    {caseItem.isPausedCase
                      ? 'It is an honest decision, not a product win.'
                      : 'About 10 products on website, 20 to 30 visitors, no revenue; 551-member daily price community.'}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
