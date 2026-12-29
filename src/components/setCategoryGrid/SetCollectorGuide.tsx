import type { ReactNode } from "react";
import { ExternalLink } from "lucide-react";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { formatDateStamp } from "../../utils/formatDateStamp";
import "./SetCollectorGuide.scss";

type GuideRecord = Record<string, unknown>;

type SetCollectorGuideProps = {
  activeSetName: string;
  guide: GuideRecord;
  onViewModeChange: (mode: "collection" | "guide") => void;
  viewMode: "collection" | "guide";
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
  title,
}: {
  children: ReactNode;
  className?: string;
  title: string;
}) {
  return (
    <section className={`set-collector-guide__section ${className}`.trim()}>
      <h3>{title}</h3>
      {children}
    </section>
  );
}

function TextList({ items }: { items: unknown[] }) {
  const textItems = items.filter(
    (item): item is string =>
      typeof item === "string" && item.trim().length > 0,
  );
  if (textItems.length === 0) return null;
  return (
    <ul className="set-collector-guide__text-list">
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

function SummaryCard({ item }: { item: unknown }) {
  if (!isRecord(item)) return <GenericValue value={item} />;
  const title = typeof item.title === "string" ? item.title : null;
  const name = typeof item.name === "string" ? item.name : null;
  const number = typeof item.number === "string" ? item.number : null;
  const description =
    typeof item.description === "string" ? item.description : null;
  const reason = typeof item.reason === "string" ? item.reason : null;

  return (
    <article className="set-collector-guide__story-card">
      {(title || name) && (
        <h4>
          {name ?? title}
          {number && (
            <span className="set-collector-guide__number">{number}</span>
          )}
        </h4>
      )}
      {(description || reason) && <p>{description ?? reason}</p>}
      {!title && !name && !description && !reason && (
        <GenericValue value={item} />
      )}
    </article>
  );
}

function SummaryCards({ items }: { items: unknown[] }) {
  const contentItems = items.filter(hasContent);
  if (contentItems.length === 0) return null;
  return (
    <div className="set-collector-guide__story-grid">
      {contentItems.map((item, index) => (
        <SummaryCard key={index} item={item} />
      ))}
    </div>
  );
}

function SetViewToggle({
  onViewModeChange,
  viewMode,
}: {
  onViewModeChange: (mode: "collection" | "guide") => void;
  viewMode: "collection" | "guide";
}) {
  return (
    <div
      aria-label="Set view"
      className="set-collector-guide__view-toggle"
      role="group"
    >
      <button
        aria-pressed={viewMode === "collection"}
        onClick={() => onViewModeChange("collection")}
        type="button"
      >
        Collection
      </button>
      <button
        aria-pressed={viewMode === "guide"}
        onClick={() => onViewModeChange("guide")}
        type="button"
      >
        Set Guide
      </button>
    </div>
  );
}

function Snapshot({
  onViewModeChange,
  snapshot,
  viewMode,
}: {
  onViewModeChange: (mode: "collection" | "guide") => void;
  snapshot: GuideRecord;
  viewMode: "collection" | "guide";
}) {
  const metrics = [
    ["Main set", snapshot.main_set_count],
    ["Secret rares", snapshot.secret_rare_count],
    ["Unique cards", snapshot.total_card_count],
    ["Master set", snapshot.master_set_count],
  ].filter(([, value]) => typeof value === "number") as [string, number][];
  const features = Array.isArray(snapshot.key_features)
    ? snapshot.key_features.filter(
        (feature): feature is string => typeof feature === "string",
      )
    : [];
  const summaries = Array.isArray(snapshot.summary) ? snapshot.summary : [];
  const subsets = Array.isArray(snapshot.subsets) ? snapshot.subsets : [];
  const releaseDate =
    typeof snapshot.release_date === "string" ? snapshot.release_date : null;
  const formattedReleaseDate = releaseDate
    ? formatDateStamp(releaseDate)
    : null;

  return (
    <section className="set-collector-guide__snapshot">
      <div className="set-collector-guide__snapshot-content">
        <div className="set-collector-guide__snapshot-heading">
          <div className="set-collector-guide__snapshot-title">
            <h3>
              {typeof snapshot.name === "string"
                ? snapshot.name
                : "Set snapshot"}
            </h3>
            <p className="set-collector-guide__snapshot-meta">
              {[snapshot.series, snapshot.expansion_type, formattedReleaseDate]
                .filter((value): value is string => typeof value === "string")
                .join(" · ")}
            </p>
          </div>
        </div>

        {features.length > 0 && (
          <div
            className="set-collector-guide__feature-list"
            aria-label="Key features"
          >
            {features.map((feature) => (
              <span key={feature}>{feature}</span>
            ))}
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

        {summaries.length > 0 && <TextList items={summaries} />}

        {subsets.length > 0 && (
          <div className="set-collector-guide__subsets">
            <h4>Included subsets</h4>
            <ul>
              {subsets.map((subset, index) => {
                const subsetRecord = isRecord(subset) ? subset : {};
                const name =
                  typeof subsetRecord.name === "string"
                    ? subsetRecord.name
                    : `Subset ${index + 1}`;
                return (
                  <li key={`${name}:${index}`}>
                    <span>{name}</span>
                    {typeof subsetRecord.card_count === "number" && (
                      <strong>
                        {subsetRecord.card_count.toLocaleString("en-US")}
                      </strong>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        <SetViewToggle
          onViewModeChange={onViewModeChange}
          viewMode={viewMode}
        />
      </div>
    </section>
  );
}

function PullRates({ items }: { items: unknown[] }) {
  const rates = items.filter(isRecord);
  if (rates.length === 0) return null;
  return (
    <div className="set-collector-guide__pull-rates">
      <h4>Pull rates</h4>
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
  return (
    <GuideSection
      title="Collecting notes"
      className="set-collector-guide__notes"
    >
      {Array.isArray(notes.summary) && <TextList items={notes.summary} />}
      {Array.isArray(notes.variants) && (
        <div className="set-collector-guide__note-block">
          <h4>Variants</h4>
          <TextList items={notes.variants} />
        </div>
      )}
      {typeof notes.completion_difficulty === "string" && (
        <div className="set-collector-guide__difficulty">
          <span>Completion difficulty</span>
          <p>{notes.completion_difficulty}</p>
        </div>
      )}
      {Array.isArray(notes.pull_rates) && (
        <PullRates items={notes.pull_rates} />
      )}
      {Array.isArray(notes.pull_rates_sources) &&
        notes.pull_rates_sources.some(isRecord) && (
          <div className="set-collector-guide__note-block">
            <h4>Pull-rate sources</h4>
            <SourceList items={notes.pull_rates_sources} />
          </div>
        )}
      {Array.isArray(notes.suggested_goals) && (
        <div className="set-collector-guide__note-block">
          <h4>Suggested goals</h4>
          <ol className="set-collector-guide__goals">
            {notes.suggested_goals
              .filter((goal): goal is string => typeof goal === "string")
              .map((goal, index) => (
                <li key={`${index}:${goal}`}>{goal}</li>
              ))}
          </ol>
        </div>
      )}
      {typeof notes.product_notes === "string" && (
        <div className="set-collector-guide__note-block">
          <h4>Products and packs</h4>
          <p>{notes.product_notes}</p>
        </div>
      )}
    </GuideSection>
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
  const notes = isRecord(guide.collecting_notes)
    ? guide.collecting_notes
    : null;
  const collectorVerdict =
    typeof guide.collector_verdict === "string"
      ? guide.collector_verdict
      : null;
  const sections: Array<[string, string]> = [
    ["what_defines_this_set", "What defines this set"],
    ["key_chase_cards", "Key chase cards"],
    ["hidden_gems", "Hidden gems"],
    ["interesting_trivia", "Interesting trivia"],
  ];
  const knownKeys = new Set([
    "set_snapshot",
    "collecting_notes",
    "collector_verdict",
    "related_expansions",
    "sources",
    ...sections.map(([key]) => key),
  ]);
  const extraEntries = Object.entries(guide).filter(
    ([key, value]) => !knownKeys.has(key) && hasContent(value),
  );

  return (
    <div
      className={`set-collector-guide${viewMode === "collection" ? " set-collector-guide--collection" : " ui-scroll-reveal"}`}
      ref={revealRef}
    >
      {snapshot ? (
        <Snapshot
          onViewModeChange={onViewModeChange}
          snapshot={snapshot}
          viewMode={viewMode}
        />
      ) : (
        <section className="set-collector-guide__snapshot">
          <div className="set-collector-guide__snapshot-content">
            <div className="set-collector-guide__snapshot-title">
              <h3>{activeSetName}</h3>
            </div>
            <SetViewToggle
              onViewModeChange={onViewModeChange}
              viewMode={viewMode}
            />
          </div>
        </section>
      )}

      {viewMode === "guide" && (
        <>
          {collectorVerdict && (
            <GuideSection
              title="Collector’s note"
              className="set-collector-guide__collector-note"
            >
              <p>{collectorVerdict}</p>
            </GuideSection>
          )}

          {sections.map(([key, title]) => {
            const items = Array.isArray(guide[key])
              ? (guide[key] as unknown[])
              : [];
            if (items.filter(hasContent).length === 0) return null;
            return (
              <GuideSection key={key} title={title}>
                <SummaryCards items={items} />
              </GuideSection>
            );
          })}

          {notes && <CollectingNotes notes={notes} />}

          {Array.isArray(guide.related_expansions) &&
            guide.related_expansions.filter(hasContent).length > 0 && (
              <GuideSection title="Related expansions">
                <SummaryCards items={guide.related_expansions} />
              </GuideSection>
            )}

          {Array.isArray(guide.sources) &&
            guide.sources.filter(isRecord).length > 0 && (
              <GuideSection
                title="Sources"
                className="set-collector-guide__sources"
              >
                <SourceList items={guide.sources} />
              </GuideSection>
            )}

          {extraEntries.map(([key, value]) => (
            <GuideSection key={key} title={humanize(key)}>
              <GenericValue value={value} />
            </GuideSection>
          ))}
        </>
      )}
    </div>
  );
}
