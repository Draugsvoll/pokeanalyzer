import { useEffect, useState } from "react";
import { ExternalLink } from "lucide-react";
import opportunitiesJson from "../../../market_opportunities_test.json";
import { fetchCardById } from "../../services/cardApi";
import { Badge } from "../../components/ui/Badge";
import { logClientError } from "../../utils/logClientError";
import "./MarketOpportunities.scss";

type OpportunitySource = { title: string; url: string };
type Opportunity = {
  card_id: string;
  pokemon_name: string;
  set_name: string;
  card_number: string;
  rarity: string;
  opportunity_title: string;
  opportunity_score: number;
  recommended_condition: {
    condition: string;
    summary?: string;
    opportunity_score_explanation?: string[];
  };
  opportunity_score_explanation?: string[];
  summary?: string[];
  risk?: { risk_score: number; risk_summary: string | string[] };
  sources: OpportunitySource[];
};
type OpportunityData = {
  vintage: Opportunity[];
  modern: Opportunity[];
};

const opportunityData = (
  Array.isArray(opportunitiesJson) ? opportunitiesJson[0] : opportunitiesJson
) as unknown as OpportunityData;
const opportunities = [
  ...opportunityData.vintage.map((item) => ({ ...item, era: "Vintage" })),
  ...opportunityData.modern.map((item) => ({ ...item, era: "Modern" })),
];

function safeHttpUrl(value: string): string | null {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:"
      ? url.href
      : null;
  } catch {
    return null;
  }
}

function OpportunityCard({
  opportunity,
  image,
}: {
  opportunity: (typeof opportunities)[number];
  image?: string;
}) {
  const rationale =
    opportunity.summary ??
    opportunity.opportunity_score_explanation ??
    opportunity.recommended_condition.opportunity_score_explanation ??
    [];

  return (
    <article className="market-opportunities__card">
      <div className="market-opportunities__image-panel">
        <Badge
          accent="green"
          size="sm"
          weight="strong"
        >
          Score {opportunity.opportunity_score}
        </Badge>
        {image ? (
          <img
            src={image}
            alt={`${opportunity.pokemon_name} ${opportunity.set_name} card`}
            loading="lazy"
          />
        ) : (
          <span className="market-opportunities__image-placeholder">
            Card image unavailable
          </span>
        )}
      </div>

      <div className="market-opportunities__content">
        <header className="market-opportunities__heading">
          <h3>{opportunity.opportunity_title}</h3>
          <div className="market-opportunities__facts">
            <Badge
              accent={opportunity.era === "Vintage" ? "yellow" : "blue"}
              size="sm"
              weight="strong"
            >
              {opportunity.era}
            </Badge>
            <span>
              {opportunity.pokemon_name} · {opportunity.set_name} · #{opportunity.card_number}
            </span>
            <span>{opportunity.rarity}</span>
          </div>
        </header>

        <div className="market-opportunities__condition">
          <span>Recommended condition</span>
          <strong>{opportunity.recommended_condition.condition}</strong>
        </div>

        <div className="market-opportunities__body">
          {opportunity.recommended_condition.summary && (
            <p>{opportunity.recommended_condition.summary}</p>
          )}
          {rationale.map((paragraph, index) => (
            <p key={`${opportunity.card_id}-summary-${index}`}>{paragraph}</p>
          ))}
        </div>

        {opportunity.risk && (
          <details className="market-opportunities__risk">
            <summary>Risk score {opportunity.risk.risk_score}</summary>
            {(Array.isArray(opportunity.risk.risk_summary)
              ? opportunity.risk.risk_summary
              : [opportunity.risk.risk_summary]
            ).map((paragraph, index) => (
              <p key={`${opportunity.card_id}-risk-${index}`}>{paragraph}</p>
            ))}
          </details>
        )}

        {opportunity.sources.length > 0 && (
          <ul className="market-opportunities__sources">
            {opportunity.sources.map((source) => {
              const url = safeHttpUrl(source.url);
              return url ? (
                <li key={source.url}>
                  <a href={url} rel="noopener noreferrer" target="_blank">
                    {source.title}
                    <ExternalLink aria-hidden="true" />
                  </a>
                </li>
              ) : null;
            })}
          </ul>
        )}
      </div>
    </article>
  );
}

export function MarketOpportunities() {
  const [images, setImages] = useState<Record<string, string>>({});

  useEffect(() => {
    const controller = new AbortController();
    const cardIds = [...new Set(opportunities.map(({ card_id }) => card_id))];

    void Promise.allSettled(
      cardIds.map((cardId) => fetchCardById(cardId, controller.signal)),
    ).then((results) => {
      if (controller.signal.aborted) return;
      const nextImages: Record<string, string> = {};
      results.forEach((result, index) => {
        if (result.status === "fulfilled" && result.value.image) {
          nextImages[cardIds[index]] = result.value.image;
        } else if (result.status === "rejected" && !controller.signal.aborted) {
          logClientError(`Failed to load market opportunity card ${cardIds[index]}`, result.reason);
        }
      });
      setImages(nextImages);
    });

    return () => controller.abort();
  }, []);

  return (
    <section className="market-opportunities" aria-labelledby="market-opportunities-title">
      <header className="market-opportunities__section-header">
        <h2 id="market-opportunities-title">Market Opportunities</h2>
        <p>Cards with notable collector demand and pricing signals.</p>
      </header>
      <div className="market-opportunities__grid">
        {opportunities.map((opportunity) => (
          <OpportunityCard
            key={opportunity.card_id}
            opportunity={opportunity}
            image={images[opportunity.card_id]}
          />
        ))}
      </div>
    </section>
  );
}
