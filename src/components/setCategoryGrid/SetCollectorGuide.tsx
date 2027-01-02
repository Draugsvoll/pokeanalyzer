import {
  useCallback,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import type { CSSProperties, ReactNode } from "react";
import {
  BookOpen,
  Crown,
  ExternalLink,
  Gem,
  MessageSquare,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { formatDateStamp } from "../../utils/formatDateStamp";
import { Badge } from "../ui/Badge";
import { CardImageDepth } from "../ui/CardImageDepth";
import "./SetCollectorGuide.scss";

type GuideRecord = Record<string, unknown>;
type SetCollectorGuideViewMode =
  | "collection"
  | "overview"
  | "discover"
  | "related"
  | "collecting-notes"
  | "trivia";

type SetCollectorGuideProps = {
  activeSetName: string;
  guide: GuideRecord;
  onViewModeChange: (mode: SetCollectorGuideViewMode) => void;
  viewMode: SetCollectorGuideViewMode;
};

function isRecord(value: unknown): value is GuideRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function hasContent(value: unknown): boolean {
  if (typeof value === "string") return value.trim().length > 0;
  if (Array.isArray(value)) return value.some(hasContent);
  if (isRecord(value)) return Object.values(value).some(hasContent);
  return value !== null && value !== undefined;
}

function getSafeImageUrl(value: unknown): string | null {
  if (typeof value !== "string" || !value.trim()) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}

function GuideImage({
  animateOnLoad = false,
  alt,
  className,
  src,
}: {
  animateOnLoad?: boolean;
  alt: string;
  className: string;
  src: unknown;
}) {
  const safeSrc = getSafeImageUrl(src);
  if (!safeSrc) return null;
  return (
    <img
      alt={alt}
      className={className}
      decoding="async"
      loading="lazy"
      onLoad={(event) => {
        if (!animateOnLoad) return;
        const image = event.currentTarget;
        const revealImage = () => {
          image.parentElement?.classList.add(
            "set-collector-guide__display-card--loaded",
          );
        };
        if (typeof image.decode === "function") {
          void image.decode().then(revealImage, revealImage);
        } else {
          revealImage();
        }
      }}
      onError={(event) => {
        event.currentTarget.hidden = true;
      }}
      src={safeSrc}
    />
  );
}

function humanize(value: string) {
  return value
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^./, (character) => character.toLocaleUpperCase("en-US"));
}

function GuideSection({
  children,
  className = "",
  icon: Icon,
  title,
}: {
  children: ReactNode;
  className?: string;
  icon?: LucideIcon;
  title: string;
}) {
  return (
    <section className={`set-collector-guide__section ${className}`.trim()}>
      <h3>
        {Icon && (
          <Icon
            aria-hidden="true"
            className="set-collector-guide__heading-icon"
          />
        )}
        {title}
      </h3>
      {children}
    </section>
  );
}

function TextList({
  className,
  items,
}: {
  className?: string;
  items: unknown[];
}) {
  const textItems = items.filter(
    (item): item is string =>
      typeof item === "string" && item.trim().length > 0,
  );
  if (textItems.length === 0) return null;
  return (
    <ul
      className={`set-collector-guide__text-list ${className ?? ""}`.trim()}
    >
      {textItems.map((item, index) => (
        <li key={`${index}:${item}`}>{item}</li>
      ))}
    </ul>
  );
}

function SourceLink({ source }: { source: GuideRecord }) {
  const title = typeof source.title === "string" ? source.title : "Source";
  const url = typeof source.url === "string" ? source.url : "";
  let safeUrl = "";
  try {
    const parsedUrl = new URL(url);
    if (parsedUrl.protocol === "https:" || parsedUrl.protocol === "http:") {
      safeUrl = parsedUrl.href;
    }
  } catch {
    safeUrl = "";
  }

  return safeUrl ? (
    <a href={safeUrl} rel="noreferrer" target="_blank">
      {title}
      <ExternalLink aria-hidden="true" />
    </a>
  ) : (
    <span>{title}</span>
  );
}

function SourceList({ items }: { items: unknown[] }) {
  const sources = items.filter(isRecord);
  if (sources.length === 0) return null;
  return (
    <ul className="set-collector-guide__source-list">
      {sources.map((source, index) => (
        <li key={index}>
          <SourceLink source={source} />
        </li>
      ))}
    </ul>
  );
}

function SummaryCard({
  className = "set-collector-guide__story-card",
  headingTag = "h4",
  item,
  layout = "grid",
}: {
  className?: string;
  headingTag?: "h3" | "h4";
  item: unknown;
  layout?: "grid" | "horizontal";
}) {
  if (!isRecord(item)) return <GenericValue value={item} />;
  const title = typeof item.title === "string" ? item.title : null;
  const name = typeof item.name === "string" ? item.name : null;
  const number = typeof item.number === "string" ? item.number : null;
  const description =
    typeof item.description === "string" ? item.description : null;
  const reason = typeof item.reason === "string" ? item.reason : null;
  const imageUrl = getSafeImageUrl(item.image_url);
  const imageAlt = [name ?? title, number].filter(Boolean).join(" ");
  const HeadingTag = headingTag;
  const articleClassName = [
    className,
    layout === "horizontal" && !imageUrl
      ? "set-collector-discover__card--no-image"
      : "",
  ]
    .filter(Boolean)
    .join(" ");
  const details = (
    <>
      {layout === "horizontal" && number && (
        <span className="set-collector-discover__number">{number}</span>
      )}
      {(title || name) && (
        <HeadingTag>
          {name ?? title}
          {layout === "grid" && number && (
            <span className="set-collector-guide__number">{number}</span>
          )}
        </HeadingTag>
      )}
      {(description || reason) && <p>{description ?? reason}</p>}
      {!title && !name && !description && !reason && !imageUrl && (
        <GenericValue value={item} />
      )}
    </>
  );

  return (
    <article className={articleClassName}>
      {imageUrl && (
        <GuideImage
          alt={imageAlt || "Featured set card"}
          className="set-collector-guide__story-card-image"
          src={imageUrl}
        />
      )}
      {layout === "horizontal" ? (
        <div className="set-collector-discover__copy">{details}</div>
      ) : (
        details
      )}
    </article>
  );
}

function SummaryCards({
  cardClassName = "set-collector-guide__story-card",
  className = "set-collector-guide__story-grid",
  headingTag = "h4",
  items,
  layout = "grid",
}: {
  cardClassName?: string;
  className?: string;
  headingTag?: "h3" | "h4";
  items: unknown[];
  layout?: "grid" | "horizontal";
}) {
  const contentItems = items.filter(hasContent);
  if (contentItems.length === 0) return null;
  return (
    <div className={className}>
      {contentItems.map((item, index) => (
        <SummaryCard
          className={cardClassName}
          headingTag={headingTag}
          item={item}
          key={index}
          layout={layout}
        />
      ))}
    </div>
  );
}

function WhatDefinesAccordionItem({
  content,
  id,
  onToggle,
  open,
  title,
}: {
  content: ReactNode;
  id: string;
  onToggle: () => void;
  open: boolean;
  title: string;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const hasInitializedRef = useRef(false);

  useLayoutEffect(() => {
    const element = contentRef.current;
    if (!element) return;

    const reducedMotion = element.ownerDocument.defaultView?.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    )?.matches;
    if (!hasInitializedRef.current || reducedMotion) {
      hasInitializedRef.current = true;
      element.style.height = open ? "auto" : "0px";
      return;
    }

    element.style.height = `${element.getBoundingClientRect().height}px`;
    element.getBoundingClientRect();
    const frame = window.requestAnimationFrame(() => {
      element.style.height = open ? `${element.scrollHeight}px` : "0px";
    });

    return () => window.cancelAnimationFrame(frame);
  }, [open]);

  return (
    <div className="set-collector-overview__accordion-item">
      <button
        aria-controls={id}
        aria-expanded={open}
        className="set-collector-overview__accordion-trigger"
        onClick={onToggle}
        type="button"
      >
        <span className="set-collector-overview__accordion-label">{title}</span>
      </button>
      <div
        aria-hidden={!open}
        className="set-collector-overview__accordion-content"
        data-expanded={open}
        id={id}
        onTransitionEnd={(event) => {
          if (open && event.propertyName === "height") {
            event.currentTarget.style.height = "auto";
          }
        }}
        ref={contentRef}
      >
        <div className="set-collector-overview__accordion-inner">{content}</div>
      </div>
    </div>
  );
}

function WhatDefinesAccordion({ items }: { items: unknown[] }) {
  const contentItems = items.filter(hasContent);
  const [openIndexes, setOpenIndexes] = useState(() => new Set([0]));
  const accordionId = useId();
  if (contentItems.length === 0) return null;

  return (
    <div className="set-collector-overview__accordion">
      {contentItems.map((item, index) => {
        const record = isRecord(item) ? item : null;
        const title =
          (typeof record?.title === "string" && record.title) ||
          (typeof record?.name === "string" && record.name) ||
          (typeof item === "string" && item) ||
          `Set detail ${index + 1}`;
        const description =
          (typeof record?.description === "string" && record.description) ||
          (typeof record?.reason === "string" && record.reason) ||
          null;
        const additionalFields = record
          ? Object.fromEntries(
              Object.entries(record).filter(
                ([key]) => key !== "title" && key !== "name",
              ),
            )
          : null;

        return (
          <WhatDefinesAccordionItem
            content={
              description ? (
                <p>{description}</p>
              ) : (
                additionalFields && <GenericValue value={additionalFields} />
              )
            }
            id={`${accordionId}-item-${index}`}
            key={`${index}:${title}`}
            onToggle={() => {
              setOpenIndexes((current) => {
                const next = new Set(current);
                if (next.has(index)) next.delete(index);
                else next.add(index);
                return next;
              });
            }}
            open={openIndexes.has(index)}
            title={title}
          />
        );
      })}
    </div>
  );
}

function DiscoverPanel({
  accent,
  icon: Icon,
  items,
  title,
}: {
  accent?: "purple";
  icon: LucideIcon;
  items: unknown[];
  title: string;
}) {
  if (!items.some(hasContent)) return null;

  return (
    <section
      className={`set-collector-discover__panel${accent ? ` set-collector-discover__panel--${accent}` : ""}`}
    >
      <h3>
        <Icon
          aria-hidden="true"
          className="set-collector-guide__heading-icon"
        />
        {title}
      </h3>
      <SummaryCards
        cardClassName="set-collector-guide__story-card set-collector-discover__card"
        className="set-collector-discover__cards"
        items={items}
        layout="horizontal"
      />
    </section>
  );
}

function DiscoverView({
  hiddenGemCards,
  keyChaseCards,
}: {
  hiddenGemCards: unknown[];
  keyChaseCards: unknown[];
}) {
  const gridRef = useRef<HTMLDivElement | null>(null);
  const revealRef = useScrollReveal<HTMLDivElement>();
  const setGridRef = useCallback(
    (element: HTMLDivElement | null) => {
      revealRef(element);
      gridRef.current = element;
    },
    [revealRef],
  );

  useLayoutEffect(() => {
    const discoverGrid = gridRef.current;
    if (!discoverGrid) return;

    const cardGrids = Array.from(
      discoverGrid.querySelectorAll<HTMLElement>(
        ".set-collector-discover__cards",
      ),
    );
    if (cardGrids.length < 2) return;

    const alignRows = () => {
      const cardsByGrid = cardGrids.map((grid) =>
        Array.from(grid.children).filter(
          (child): child is HTMLElement => child instanceof HTMLElement,
        ),
      );
      cardsByGrid.flat().forEach((card) => {
        card.style.minHeight = "";
      });

      if (window.matchMedia("(max-width: 56rem)").matches) return;

      const rowCount = Math.max(
        ...cardsByGrid.map((cards) => Math.ceil(cards.length / 2)),
      );
      for (let row = 0; row < rowCount; row += 1) {
        const rowCards = cardsByGrid.flatMap((cards) =>
          cards.slice(row * 2, row * 2 + 2),
        );
        const rowHeight = Math.max(
          ...rowCards.map((card) => card.offsetHeight),
        );
        rowCards.forEach((card) => {
          card.style.minHeight = `${rowHeight}px`;
        });
      }
    };

    let resizeFrame = 0;
    const handleResize = () => {
      window.cancelAnimationFrame(resizeFrame);
      resizeFrame = window.requestAnimationFrame(alignRows);
    };

    alignRows();
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.cancelAnimationFrame(resizeFrame);
      cardGrids
        .flatMap((grid) => Array.from(grid.children))
        .forEach((child) => {
          if (child instanceof HTMLElement) child.style.minHeight = "";
        });
    };
  }, [hiddenGemCards, keyChaseCards]);

  const hasBothPanels =
    keyChaseCards.some(hasContent) && hiddenGemCards.some(hasContent);

  return (
    <div
      className={`set-collector-discover ui-scroll-reveal${hasBothPanels ? "" : " set-collector-discover--single"}`}
      ref={setGridRef}
    >
      <DiscoverPanel
        icon={Crown}
        items={keyChaseCards}
        title="Chase cards"
      />
      <DiscoverPanel
        accent="purple"
        icon={Gem}
        items={hiddenGemCards}
        title="Hidden gems"
      />
    </div>
  );
}

function SetViewToggle({
  hasRelatedSets,
  hasCollectingNotes,
  hasTrivia,
  onViewModeChange,
  viewMode,
}: {
  hasRelatedSets: boolean;
  hasCollectingNotes: boolean;
  hasTrivia: boolean;
  onViewModeChange: (mode: SetCollectorGuideViewMode) => void;
  viewMode: SetCollectorGuideViewMode;
}) {
  const toggleRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const options: { label: string; value: SetCollectorGuideViewMode }[] = [
    { label: "Collection", value: "collection" },
    { label: "Overview", value: "overview" },
    { label: "Discover", value: "discover" },
  ];
  if (hasCollectingNotes) {
    options.push({ label: "Collecting Notes", value: "collecting-notes" });
  }
  if (hasRelatedSets) {
    options.push({ label: "Related Sets", value: "related" });
  }
  if (hasTrivia) options.push({ label: "Trivia", value: "trivia" });

  useLayoutEffect(() => {
    const toggle = toggleRef.current;
    const indicator = indicatorRef.current;
    const activeButton = toggle?.querySelector<HTMLButtonElement>(
      'button[aria-pressed="true"]',
    );
    if (!toggle || !indicator || !activeButton) return;

    const updateIndicator = () => {
      indicator.style.width = `${activeButton.offsetWidth}px`;
      indicator.style.transform = `translate(${activeButton.offsetLeft}px, ${activeButton.offsetTop + activeButton.offsetHeight - indicator.offsetHeight}px)`;
    };

    updateIndicator();
    const resizeObserver = new ResizeObserver(updateIndicator);
    resizeObserver.observe(toggle);
    resizeObserver.observe(activeButton);
    return () => resizeObserver.disconnect();
  }, [options.length, viewMode]);

  return (
    <div className="set-explorer-overview__view-toggle-shell">
      <div
        aria-label="Set view"
        className="set-explorer-overview__view-toggle"
        ref={toggleRef}
        role="group"
      >
        {options.map((option) => (
          <button
            aria-pressed={viewMode === option.value}
            key={option.value}
            onClick={() => onViewModeChange(option.value)}
            type="button"
          >
            {option.label}
          </button>
        ))}
        <span
          aria-hidden="true"
          className="set-explorer-overview__view-toggle-indicator"
          ref={indicatorRef}
        />
      </div>
    </div>
  );
}

function Snapshot({ snapshot }: { snapshot: GuideRecord }) {
  const metrics = [
    ["Main set", snapshot.main_set_count],
    ["Unique cards", snapshot.total_card_count],
    ["Master set", snapshot.master_set_count],
    ["Secret rares", snapshot.secret_rare_count],
  ].filter(([, value]) => typeof value === "number") as [string, number][];
  const features = Array.isArray(snapshot.key_features)
    ? snapshot.key_features.filter(
        (feature): feature is string => typeof feature === "string",
      )
    : [];
  const releaseDate =
    typeof snapshot.release_date === "string" ? snapshot.release_date : null;
  const formattedReleaseDate = releaseDate
    ? formatDateStamp(releaseDate)
    : null;
  const featuredImages = Array.isArray(snapshot.featured_images)
    ? snapshot.featured_images
        .map((image) => (isRecord(image) ? image.image_url : image))
        .filter((image): image is string => getSafeImageUrl(image) !== null)
    : [];
  const snapshotName =
    typeof snapshot.name === "string" ? snapshot.name : "Set";

  return (
    <section className="set-collector-guide__snapshot">
      <div className="set-collector-guide__snapshot-content">
        <div className="set-collector-guide__snapshot-heading">
          <div className="set-collector-guide__snapshot-title">
            <h3>{snapshotName === "Set" ? "Set snapshot" : snapshotName}</h3>
            <p className="set-collector-guide__snapshot-meta">
              {[snapshot.series, snapshot.expansion_type, formattedReleaseDate]
                .filter(
                  (value): value is string =>
                    typeof value === "string" &&
                    value.trim().toLowerCase() !== "standard expansion",
                )
                .join(" · ")}
            </p>
            {features.length > 0 && (
              <div
                aria-label="Key features"
                className="set-collector-guide__feature-list"
              >
                {features.map((feature) => (
                  <Badge accent="neutral" key={feature} size="sm">
                    {feature}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </div>

        {featuredImages.length > 0 && (
          <div
            aria-label="Featured cards"
            className="set-collector-guide__snapshot-images"
            role="group"
          >
            {featuredImages.map((imageUrl, index) => {
              const centerIndex = (featuredImages.length - 1) / 2;
              const spread =
                centerIndex === 0 ? 0 : (index - centerIndex) / centerIndex;
              const distanceFromCenter = Math.abs(spread);
              return (
                <CardImageDepth
                  className="set-collector-guide__display-card"
                  key={`${index}:${imageUrl}`}
                  style={
                    {
                      "--snapshot-card-angle": `${spread * 11}deg`,
                      "--card-image-depth-rest-y": `${distanceFromCenter * 0.2}rem`,
                      "--snapshot-card-scale": `${1.04 - distanceFromCenter * 0.11}`,
                      "--snapshot-card-z-index": String(
                        Math.round((1 - distanceFromCenter) * 10) + 1,
                      ),
                    } as CSSProperties
                  }
                >
                  <GuideImage
                    alt={`${snapshotName} featured card ${index + 1}`}
                    animateOnLoad
                    className="set-collector-guide__snapshot-image"
                    src={imageUrl}
                  />
                </CardImageDepth>
              );
            })}
          </div>
        )}

        {metrics.length > 0 && (
          <dl className="set-collector-guide__metrics">
            {metrics.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value.toLocaleString("en-US")}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}

function PullRates({ items }: { items: unknown[] }) {
  const rates = items.filter(isRecord);
  if (rates.length === 0) return null;
  return (
    <div className="set-collector-guide__pull-rates">
      {rates.map((rate, index) => (
        <article key={index}>
          <strong>
            {typeof rate.rarity === "string"
              ? rate.rarity
              : `Rarity ${index + 1}`}
          </strong>
          {typeof rate.rate === "string" && <p>{rate.rate}</p>}
          {isRecord(rate.source) && <SourceLink source={rate.source} />}
        </article>
      ))}
    </div>
  );
}

function CollectingNotes({ notes }: { notes: GuideRecord }) {
  const summary = Array.isArray(notes.summary) ? notes.summary : [];
  const variants = Array.isArray(notes.variants) ? notes.variants : [];
  const suggestedGoals = Array.isArray(notes.suggested_goals)
    ? notes.suggested_goals.filter(hasContent)
    : [];
  const hasSetSizeContent = [summary, variants].some((items) =>
    items.some((item) => typeof item === "string" && item.trim().length > 0),
  );

  return (
    <>
      {hasSetSizeContent && (
        <GuideSection
          title="Set size and variants"
          className="set-collector-guide__notes"
        >
          <TextList
            className="set-collector-guide__text-list--blue"
            items={summary}
          />
          {variants.some(
            (item) => typeof item === "string" && item.trim().length > 0,
          ) && (
            <div className="set-collector-guide__note-block">
              <h4>Available variants</h4>
              <TextList
                className="set-collector-guide__text-list--purple"
                items={variants}
              />
            </div>
          )}
        </GuideSection>
      )}
      {typeof notes.completion_difficulty === "string" && (
        <GuideSection title="Completion difficulty">
          <p className="set-collector-guide__note-copy">
            {notes.completion_difficulty}
          </p>
        </GuideSection>
      )}
      {suggestedGoals.length > 0 && (
        <GuideSection title="Suggested goals">
          <ol className="set-collector-guide__goals">
            {suggestedGoals.map((goal, index) => {
              if (typeof goal === "string") {
                return <li key={`${index}:${goal}`}>{goal}</li>;
              }
              if (!isRecord(goal)) return null;

              const title = typeof goal.title === "string" ? goal.title : null;
              const description =
                typeof goal.description === "string" ? goal.description : null;
              const difficulty =
                typeof goal.difficulty === "number" ? goal.difficulty : null;

              return (
                <li key={`${index}:${title ?? "goal"}`}>
                  <div>
                    {title && <strong>{title}</strong>}
                    {description && <p>{description}</p>}
                    {difficulty !== null && (
                      <span>Difficulty: {difficulty}/100</span>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </GuideSection>
      )}
      {typeof notes.product_notes === "string" && (
        <GuideSection title="Product notes">
          <p className="set-collector-guide__note-copy">{notes.product_notes}</p>
        </GuideSection>
      )}
    </>
  );
}

function GenericValue({ value }: { value: unknown }): ReactNode {
  if (typeof value === "string" || typeof value === "number") {
    return <p>{String(value)}</p>;
  }
  if (typeof value === "boolean") return <p>{value ? "Yes" : "No"}</p>;
  if (Array.isArray(value)) {
    if (value.every((item) => typeof item === "string")) {
      return <TextList items={value} />;
    }
    return <SummaryCards items={value} />;
  }
  if (!isRecord(value)) return null;

  if (typeof value.url === "string") return <SourceLink source={value} />;

  return (
    <dl className="set-collector-guide__generic-fields">
      {Object.entries(value)
        .filter(([, fieldValue]) => hasContent(fieldValue))
        .map(([key, fieldValue]) => (
          <div key={key}>
            <dt>{humanize(key)}</dt>
            <dd>
              <GenericValue value={fieldValue} />
            </dd>
          </div>
        ))}
    </dl>
  );
}

export function SetCollectorGuide({
  activeSetName,
  guide,
  onViewModeChange,
  viewMode,
}: SetCollectorGuideProps) {
  const revealRef = useScrollReveal<HTMLDivElement>();
  const snapshot = isRecord(guide.set_snapshot) ? guide.set_snapshot : null;
  const snapshotSummary =
    snapshot && Array.isArray(snapshot.summary) ? snapshot.summary : [];
  const notes = isRecord(guide.collecting_notes)
    ? guide.collecting_notes
    : null;
  const pullRates = Array.isArray(notes?.pull_rates) ? notes.pull_rates : [];
  const pullRateSources = Array.isArray(notes?.pull_rates_sources)
    ? notes.pull_rates_sources
    : [];
  const hasCollectingNotes = notes !== null && hasContent(notes);
  const relatedSets = Array.isArray(guide.related_expansions)
    ? guide.related_expansions.filter(hasContent)
    : [];
  const triviaItems = Array.isArray(guide.interesting_trivia)
    ? guide.interesting_trivia.filter(hasContent)
    : [];
  const collectorVerdict =
    typeof guide.collector_verdict === "string"
      ? guide.collector_verdict
      : null;
  const whatDefinesItems = Array.isArray(guide.what_defines_this_set)
    ? guide.what_defines_this_set
    : [];
  const keyChaseCards = Array.isArray(guide.key_chase_cards)
    ? guide.key_chase_cards
    : [];
  const hiddenGemCards = Array.isArray(guide.hidden_gems)
    ? guide.hidden_gems
    : [];
  const knownKeys = new Set([
    "set_snapshot",
    "collecting_notes",
    "collector_verdict",
    "related_expansions",
    "sources",
    "interesting_trivia",
    "what_defines_this_set",
    "key_chase_cards",
    "hidden_gems",
  ]);
  const extraEntries = Object.entries(guide).filter(
    ([key, value]) => !knownKeys.has(key) && hasContent(value),
  );
  const hasOverviewPrimary =
    snapshotSummary.length > 0 || Boolean(collectorVerdict);
  const hasWhatDefinesItems = whatDefinesItems.some(hasContent);

  return (
    <>
      {snapshot ? (
        <Snapshot snapshot={snapshot} />
      ) : (
        <section className="set-collector-guide__snapshot">
          <div className="set-collector-guide__snapshot-content">
            <div className="set-collector-guide__snapshot-title">
              <h3>{activeSetName}</h3>
            </div>
          </div>
        </section>
      )}

      <SetViewToggle
        hasCollectingNotes={hasCollectingNotes}
        hasRelatedSets={relatedSets.length > 0}
        hasTrivia={triviaItems.length > 0}
        onViewModeChange={onViewModeChange}
        viewMode={viewMode}
      />

      {viewMode === "overview" && (
        <div
          className="set-collector-overview ui-scroll-reveal"
          key={`${activeSetName}:overview`}
          ref={revealRef}
        >
          <div
            className={`set-collector-overview__layout${hasWhatDefinesItems ? "" : " set-collector-overview__layout--without-defines"}${hasOverviewPrimary ? "" : " set-collector-overview__layout--without-primary"}`}
          >
            {hasOverviewPrimary && (
              <div className="set-collector-overview__primary">
                {snapshotSummary.length > 0 && (
                  <GuideSection
                    className="set-collector-guide__intro"
                    icon={BookOpen}
                    title="About this set"
                  >
                    <TextList items={snapshotSummary} />
                  </GuideSection>
                )}

                {collectorVerdict && (
                  <GuideSection
                    className="set-collector-guide__collector-note"
                    icon={MessageSquare}
                    title="Collector’s note"
                  >
                    <p>{collectorVerdict}</p>
                  </GuideSection>
                )}
              </div>
            )}

            {hasWhatDefinesItems && (
              <section className="set-collector-guide__section set-collector-overview__defines">
                <h3>
                  <Sparkles
                    aria-hidden="true"
                    className="set-collector-guide__heading-icon"
                  />
                  What defines this set
                </h3>
                <WhatDefinesAccordion items={whatDefinesItems} />
              </section>
            )}
          </div>

          {extraEntries.length > 0 && (
            <div className="set-collector-overview__extras">
              {extraEntries.map(([key, value]) => (
                <GuideSection key={key} title={humanize(key)}>
                  <GenericValue value={value} />
                </GuideSection>
              ))}
            </div>
          )}
        </div>
      )}

      {viewMode === "discover" && (
        <DiscoverView
          hiddenGemCards={hiddenGemCards}
          key={`${activeSetName}:discover`}
          keyChaseCards={keyChaseCards}
        />
      )}

      {(viewMode === "collecting-notes" ||
        viewMode === "related" ||
        viewMode === "trivia") && (
        <div
          className={`set-collector-guide__below ui-scroll-reveal${
            viewMode === "collecting-notes"
              ? " set-collector-guide__below--collecting-notes"
              : ""
          }`}
          key={`${activeSetName}:${viewMode}`}
          ref={revealRef}
        >
          {viewMode === "collecting-notes" && (
            <>
              {notes && <CollectingNotes notes={notes} />}
              {pullRates.some(isRecord) && (
                <GuideSection
                  title="Estimated pull rates"
                >
                  <PullRates items={pullRates} />
                </GuideSection>
              )}
              {pullRateSources.some(isRecord) && (
                <GuideSection
                  title="Pull-rate sources"
                >
                  <SourceList items={pullRateSources} />
                </GuideSection>
              )}
            </>
          )}

          {viewMode === "related" && (
            <section className="set-collector-guide__detail-section">
              <h3>Explore related sets</h3>
              <SummaryCards
                cardClassName="set-collector-guide__story-card set-collector-guide__detail-card"
                className="set-collector-guide__detail-grid"
                headingTag="h3"
                items={relatedSets}
              />
            </section>
          )}

          {viewMode === "trivia" && triviaItems.length > 0 && (
            <section className="set-collector-guide__detail-section">
              <h3>Did you know?</h3>
              <SummaryCards
                cardClassName="set-collector-guide__story-card set-collector-guide__detail-card set-collector-guide__detail-card--purple"
                className="set-collector-guide__detail-grid"
                headingTag="h3"
                items={triviaItems}
              />
            </section>
          )}
        </div>
      )}
    </>
  );
}
