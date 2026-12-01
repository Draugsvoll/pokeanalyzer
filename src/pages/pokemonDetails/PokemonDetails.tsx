import { DEMO_SOURCE_CARD_ID } from "../../../shared/demoCard";
import { AssetSaveActions } from "../../components/assetSaveActions/AssetSaveActions";
import { PokemonCardView } from "../../components/pokemonCardView/PokemonCardView";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  ArrowUp,
  CircleDollarSign,
  Calculator,
  Gem,
  LineChart,
  ScanSearch,
  Gavel,
  Search,
  type LucideIcon,
} from "lucide-react";
import type { PokemonCard } from "../../types/pokemon";
import { DISABLE_CARD_AI_ANALYSIS } from "../../config/cardFeatures";
import { askGrok, type GrokRequestState } from "../../utils/grok/grokClient";
import Button from "../../components/button/Button";
import { DetailsPage } from "../../components/detailsPage/DetailsPage";
import { Badge } from "../../components/ui/Badge";
import { EmbeddedCardSearchDialog } from "../../components/embeddedCardSearchDialog/EmbeddedCardSearchDialog";
import { CardFeatureAuthActions } from "./components/CardFeatureAuthActions";
import CollectorAnalysis from "./views/CollectorAnalysis/CollectorAnalysisView";
import { TcgExplorerSection } from "./views/TcgExplorer/TcgExplorerSection";
import { EbaySection } from "./views/EbaySold/EbaySection";
import { getCustomColors, type CustomColors } from "../../utils/customStylings";
import { WorthGradingView } from "./views/WorthGrading/WorthGradingView";
import { usePokemonPortfolio } from "../../hooks/pokemonPortfolio";
import { usePortfolioCache } from "../../context/portfolioCacheContextValue";
import { MarketAnalysisView } from "./views/MarketAnalysis/MarketAnalysisView";
import { FEATURE_ERROR_MESSAGE } from "./views/featureError";
import { GrokLoadingState } from "./components/GrokLoadingState";
import {
  useCredits,
  useMembershipSubscription,
  type CreditUsageFeature,
} from "../../subscriptions";
import { logClientError } from "../../utils/logClientError";
import {
  isAbortError,
  useAbortableRequest,
} from "../../hooks/useAbortableRequest";
import { waitForStoredResponse } from "../../utils/waitForStoredResponse";
import {
  CardFeatureHeader,
  CARD_FEATURE_VARIANTS_ID,
} from "./components/CardFeatureHeader";
import LoginModal from "../../components/loginmodal/Loginmodal";
import { useAuth } from "../../context/authContextValue";
import { formatCardNumber } from "../../../shared/formatCardNumber";
import { normalizeCardVariant } from "../../../shared/normalizeCardVariant";
import { fetchCardById, refreshCardPopulation } from "../../services/cardApi";
import { getRarityBadgeAccent } from "../../utils/pokemonRarity";
import { PokeTraceMarketPrices } from "./components/PokeTraceMarketPrices";
import { GradingCalculator } from "./components/GradingCalculator";
import { SetTopCardsGrid } from "./components/SetTopCardsGrid";
import { SegmentedRadioGroup } from "../../components/ui/SegmentedRadioGroup";
import { PricingBar } from "../../components/pricingBar/PricingBar";
import { MEMBERSHIP_PLANS } from "../../../shared/subscriptions/plans";
import {
  getFeatureCreditCost,
  getFeatureCreditLabel,
} from "../../../shared/subscriptions/featureCosts";
import "../../components/welcomeView/WelcomeView.scss";
import "./PokemonDetails.scss";

type ActiveView =
  "empty_view" | "collector_analysis" | "prices" | "worth_grading";

type FeatureView = Exclude<ActiveView, "empty_view">;
type StoredGrokFeature =
  "collector_analysis" | "market_analysis" | "worth_grading";

type AiFeature = {
  view: FeatureView;
  title: string;
  description: string;
  loadingMessage: string;
  icon: LucideIcon;
  color: CustomColors;
  featureKey: CreditUsageFeature;
  onOpen: () => Promise<void>;
};

function formatVariantName(variant: string) {
  return variant
    .replaceAll("_", " ")
    .toLowerCase()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function getDemoFeatureResponse(
  card: PokemonCard,
  feature: CreditUsageFeature,
) {
  if (feature === "collector_analysis") return card.grok?.collectors_analysis;
  if (feature === "market_analysis") return card.grok?.market_analysis;
  if (feature === "worth_grading") return card.grok?.worth_grading;
  return undefined;
}

function withoutPopulation(card: PokemonCard): PokemonCard {
  if (!card.pokeTrace.population) return card;
  const { population: _population, ...pokeTrace } = card.pokeTrace;
  return { ...card, pokeTrace };
}

function getNavigationCard(
  state: unknown,
  cardId: string | undefined,
): PokemonCard | null {
  if (!state || typeof state !== "object" || !cardId) return null;

  const navigationState = state as {
    card?: PokemonCard;
    navigationSource?: string;
  };

  return navigationState.card?.id === cardId
    ? withoutPopulation(navigationState.card)
    : null;
}

function PokemonDetailsForCard() {
  const { id } = useParams();
  const isDemo = id === "demo";
  const location = useLocation();
  const navigate = useNavigate();
  const cardRequestSequenceRef = useRef(0);
  const variantRequestSequenceRef = useRef(0);
  const variantRequestAbortRef = useRef<AbortController | null>(null);
  const routeCardIdRef = useRef(id);
  const navigationCard = useMemo(
    () => getNavigationCard(location.state, id),
    [id, location.state],
  );
  const prefetchedVariantCard =
    location.state &&
    typeof location.state === "object" &&
    "navigationSource" in location.state &&
    location.state.navigationSource === "card-variant"
      ? navigationCard
      : null;
  const [cardRequestState, setCardRequestState] = useState<{
    card: PokemonCard | null;
    cardId: string | undefined;
    loading: boolean;
  }>(() => ({
    card: navigationCard,
    cardId: id,
    loading: Boolean(id && !prefetchedVariantCard),
  }));
  const [cardLoadErrorId, setCardLoadErrorId] = useState<string | null>(null);
  const [cardRequestAttempt, setCardRequestAttempt] = useState(0);
  const cardStateMatchesRoute = cardRequestState.cardId === id;
  const card = cardStateMatchesRoute ? cardRequestState.card : navigationCard;
  const cardRequestPending = cardStateMatchesRoute
    ? cardRequestState.loading
    : Boolean(id && !prefetchedVariantCard);
  const loading = cardRequestPending && !card;
  const refreshingCard = cardRequestPending && Boolean(card);
  const cardLoadFailed = cardLoadErrorId === id;
  const [failedCardImageSrc, setFailedCardImageSrc] = useState<string | null>(
    null,
  );
  const [selectedPanel, setSelectedPanel] = useState<
    "ebay" | "tcg" | "analysis" | "calculator"
  >("ebay");
  const showEbay = selectedPanel === "ebay";
  const [tcgLoading, setTcgLoading] = useState(false);
  const [ebayLoading, setEbayLoading] = useState(false);
  const [activeView, setActiveView] = useState<ActiveView>("prices");
  const [cardSearchCardId, setCardSearchCardId] = useState<string | null>(null);
  const showCardSearch = Boolean(id && cardSearchCardId === id);
  const cardSearchTriggerRef = useRef<HTMLButtonElement>(null);
  const closeEmbeddedSearch = useCallback(() => {
    setCardSearchCardId(null);
  }, []);
  const [grokResponses, setGrokResponses] = useState<
    Partial<Record<CreditUsageFeature, string>>
  >({});
  const [grokErrors, setGrokErrors] = useState<
    Partial<Record<CreditUsageFeature, string>>
  >({});
  const [grokLoading, setGrokLoading] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [updatingPortfolio, setUpdatingPortfolio] = useState(false);
  const [featureCooldown, setFeatureCooldown] = useState(false);
  const [loadingVariantId, setLoadingVariantId] = useState<string | null>(null);
  const [gradingCalculatorOpen, setGradingCalculatorOpen] = useState(false);
  const [gradingCalculatorCardId, setGradingCalculatorCardId] = useState(id);
  if (gradingCalculatorCardId !== id) {
    setGradingCalculatorCardId(id);
    setGradingCalculatorOpen(false);
  }
  const { isCurrentRequest, startRequest } = useAbortableRequest();
  const { user: authUser, loading: authLoading } = useAuth();
  const { savePokemonToPortfolio, removePokemonFromPortfolio } =
    usePokemonPortfolio();
  const { isCardSaved, loadingPortfolioReferences, portfolioReferencesError } =
    usePortfolioCache();

  function updateGrokResponse(featureKey: CreditUsageFeature, value: string) {
    setGrokResponses((current) => ({ ...current, [featureKey]: value }));
  }

  function updateGrokError(featureKey: CreditUsageFeature, value: string) {
    setGrokErrors((current) => ({ ...current, [featureKey]: value }));
  }

  function openEmbeddedSearch() {
    setCardSearchCardId(id ?? null);
  }

  function retryCardRequest() {
    setCardLoadErrorId(null);
    setCardRequestState((current) => ({
      ...current,
      cardId: id,
      loading: true,
    }));
    setCardRequestAttempt((attempt) => attempt + 1);
  }

  async function handleVariantChange(variantId: string) {
    if (variantId === card?.id) return;

    variantRequestAbortRef.current?.abort();
    const controller = new AbortController();
    const requestSequence = ++variantRequestSequenceRef.current;
    variantRequestAbortRef.current = controller;
    setLoadingVariantId(variantId);

    try {
      const variantCard = await fetchCardById(variantId, controller.signal);
      if (
        controller.signal.aborted ||
        variantRequestSequenceRef.current !== requestSequence
      ) {
        return;
      }

      navigate(`/card/${encodeURIComponent(variantId)}`, {
        state: {
          card: withoutPopulation(variantCard),
          navigationSource: "card-variant",
        },
      });
    } catch (error) {
      if (!isAbortError(error)) {
        logClientError("Failed to load card variant", error);
      }
    } finally {
      if (variantRequestSequenceRef.current === requestSequence) {
        variantRequestAbortRef.current = null;
        setLoadingVariantId(null);
      }
    }
  }

  function handleEmbeddedSearchToggle() {
    if (showCardSearch) {
      closeEmbeddedSearch();
      return;
    }

    openEmbeddedSearch();
  }
  const {
    loadingSubscription,
    subscription,
    updateSubscription,
    refreshSubscription,
  } = useMembershipSubscription();
  const { creditsRemaining, updatingCredits } = useCredits(subscription);
  const hasMarketHistoryAccess =
    isDemo ||
    (!!authUser &&
      !loadingSubscription &&
      (subscription?.planId === "basic" || subscription?.planId === "pro") &&
      (subscription.status === "active" || subscription.status === "trialing"));
  const marketHistoryAccessPending =
    !isDemo && (authLoading || (!!authUser && loadingSubscription));

  useLayoutEffect(() => {
    routeCardIdRef.current = id;
  }, [id]);

  useEffect(
    () => () => {
      variantRequestSequenceRef.current += 1;
      variantRequestAbortRef.current?.abort();
    },
    [],
  );

  async function handlePortfolioToggle() {
    if (
      !card ||
      updatingPortfolio ||
      loadingPortfolioReferences ||
      portfolioReferencesError
    ) {
      return;
    }

    if (!authUser) {
      setShowLoginModal(true);
      return;
    }

    const cardWasSaved = isCardSaved(card.id);
    setUpdatingPortfolio(true);
    try {
      const success = cardWasSaved
        ? await removePokemonFromPortfolio(card.id, false)
        : await savePokemonToPortfolio(
            card,
            <PokemonCardView card={card} previewOnly readOnly />,
          );

      if (!success) return;
    } finally {
      setUpdatingPortfolio(false);
    }
  }

  async function handlePriceAnalysis(signal: AbortSignal) {
    if (!card) return false;
    return requestStoredGrokAnalysis("market_analysis", signal);
  }

  async function runPaidFeatureAction(
    view: FeatureView,
    action: () => void | Promise<void>,
  ) {
    if (
      isDemo ||
      !authUser ||
      !card ||
      featureCooldown ||
      !subscription ||
      creditsRemaining <
        getFeatureCreditCost(view === "prices" ? "market_analysis" : view)
    )
      return;

    setFeatureCooldown(true);
    setActiveView(view);
    await action();
  }

  async function requestStoredGrokAnalysis(
    featureKey: StoredGrokFeature,
    requestSignal?: AbortSignal,
  ) {
    if (DISABLE_CARD_AI_ANALYSIS || !card) return false;

    setGrokLoading(true);
    updateGrokError(featureKey, "");
    updateGrokResponse(featureKey, "");

    const signal = requestSignal ?? startRequest();
    try {
      const result = await askGrok(featureKey, {
        signal,
        cardId: card.id,
        cardName: card.name,
        cardNumber: card.number ?? "",
        setName: card.set?.name ?? "",
        ...(featureKey === "worth_grading" && {
          variantName: normalizeCardVariant(card.pokeTrace.variant) || "normal",
        }),
      });
      if (signal.aborted) return false;

      if (!result.ok) {
        if (result.status === 409) {
          await refreshSubscription();
          if (signal.aborted) return false;
        }
        updateGrokError(featureKey, FEATURE_ERROR_MESSAGE);
        return false;
      } else {
        updateSubscription(result.subscription);
        if (result.fromDatabase) {
          await waitForStoredResponse(signal);
        }
        if (signal.aborted) return false;
        updateGrokResponse(featureKey, result.text);
        return true;
      }
    } catch (error) {
      if (!isAbortError(error)) {
        updateGrokError(featureKey, FEATURE_ERROR_MESSAGE);
      }
      return false;
    } finally {
      if (isCurrentRequest(signal)) setGrokLoading(false);
    }
  }

  async function openMarketAnalysis() {
    await runPaidFeatureAction("prices", async () => {
      await handlePriceAnalysis(startRequest());
    });
  }

  async function openCollectorAnalysis() {
    await runPaidFeatureAction("collector_analysis", async () => {
      await requestStoredGrokAnalysis("collector_analysis");
    });
  }

  async function openWorthGradingAnalysis() {
    await runPaidFeatureAction("worth_grading", async () => {
      await requestStoredGrokAnalysis("worth_grading");
    });
  }

  const aiFeatures: AiFeature[] = [
    {
      view: "collector_analysis",
      title: "Collector Insights",
      loadingMessage: "Building collector report...",
      description: "AI score for long-term collectibility",
      icon: Gem,
      color: "blue",
      featureKey: "collector_analysis",
      onOpen: openCollectorAnalysis,
    },
    {
      view: "prices",
      title: "Market Analysis",
      loadingMessage: "Building market report...",
      description:
        "Scan markets to show you the cards activity and relevant metrics.",
      icon: LineChart,
      color: "yellow",
      featureKey: "market_analysis",
      onOpen: openMarketAnalysis,
    },
    {
      view: "worth_grading",
      title: "Grading",
      loadingMessage: "Building grading report...",
      description: "PSA economics for this card",
      icon: ScanSearch,
      color: "pink",
      featureKey: "worth_grading",
      onOpen: openWorthGradingAnalysis,
    },
  ];

  useEffect(() => {
    const requestSequence = ++cardRequestSequenceRef.current;
    if (!id) return;

    if (prefetchedVariantCard) {
      return;
    }

    const controller = new AbortController();

    fetchCardById(id, controller.signal)
      .then((fetchedCard) => {
        if (
          controller.signal.aborted ||
          cardRequestSequenceRef.current !== requestSequence ||
          routeCardIdRef.current !== id
        ) {
          return;
        }

        const expectedCardId = id === "demo" ? DEMO_SOURCE_CARD_ID : id;
        if (fetchedCard && fetchedCard.id !== expectedCardId) {
          throw new Error("Card response does not match the requested card");
        }

        setCardRequestState({
          card: withoutPopulation(fetchedCard),
          cardId: id,
          loading: false,
        });
        setCardLoadErrorId(null);
      })
      .catch((error: unknown) => {
        if (
          controller.signal.aborted ||
          cardRequestSequenceRef.current !== requestSequence ||
          routeCardIdRef.current !== id
        ) {
          return;
        }
        logClientError("Failed to load card", error);
        // A failed refresh must not discard the navigation placeholder.
        setCardRequestState({
          card: navigationCard,
          cardId: id,
          loading: false,
        });
        setCardLoadErrorId(id);
      });

    return () => {
      cardRequestSequenceRef.current += 1;
      controller.abort();
    };
  }, [cardRequestAttempt, id, navigationCard, prefetchedVariantCard]);

  useEffect(() => {
    if (!card?.id || cardRequestPending || marketHistoryAccessPending) return;
    if (!hasMarketHistoryAccess) return;
    const controller = new AbortController();
    const cardId = card.id;
    refreshCardPopulation(cardId, controller.signal)
      .then((updatedCard) => {
        if (
          controller.signal.aborted ||
          routeCardIdRef.current !== id ||
          updatedCard.id !== cardId
        ) {
          return;
        }
        const population = updatedCard.pokeTrace.population;
        setCardRequestState((current) =>
          current.card?.id === cardId
            ? {
                ...current,
                card: {
                  ...current.card,
                  pokeTrace: {
                    ...current.card.pokeTrace,
                    population,
                  },
                },
              }
            : current,
        );
      })
      .catch((error: unknown) => {
        if (!isAbortError(error)) {
          logClientError("Failed to refresh card population", error);
        }
      });
    return () => controller.abort();
  }, [
    card?.id,
    cardRequestPending,
    hasMarketHistoryAccess,
    id,
    marketHistoryAccessPending,
  ]);

  useEffect(() => {
    if (!featureCooldown) return;

    const cooldownTimer = window.setTimeout(() => {
      setFeatureCooldown(false);
    }, 1000);

    return () => window.clearTimeout(cooldownTimer);
  }, [featureCooldown]);

  if (loading) {
    return (
      <DetailsPage
        breadcrumbs={[
          { label: "Cards", to: "/search" },
          { label: "Loading card…" },
        ]}
        busy
        className="card-view card-view--poketrace ui-render-fade"
        content={
          <div className="card-view__market-content">
            <PokeTraceMarketPrices
              cardId=""
              data={{ currency: "USD", marketplaceUrls: {}, prices: {} }}
              dataPending
              hasMarketHistoryAccess={hasMarketHistoryAccess}
              marketHistoryAccessPending={marketHistoryAccessPending}
              pricingHref={authUser ? "/profile" : "#membership-pricing"}
            />
          </div>
        }
        contentClassName="card-view__info-side"
        media={<div aria-hidden="true" className="card-view__loading-image" />}
        mediaClassName="card-view__image-side"
        title="Loading card…"
      />
    );
  }

  if (!card) {
    return (
      <div className="card-view card-view--status default-container ui-render-fade">
        {cardLoadFailed ? (
          <>
            <h2>Oops</h2>
            <p>We couldn’t load this card. Please try again later.</p>
            <Button fill="ghost" fitContent onClick={retryCardRequest}>
              Try again
            </Button>
          </>
        ) : (
          <p>We couldn’t find this Pokémon card.</p>
        )}
      </div>
    );
  }

  const displayedCardNumber = card.number;
  const formattedDisplayedCardNumber = formatCardNumber(
    card,
    displayedCardNumber,
  );
  const breadcrumbCardLabel = card.name;
  const displayRarity = card.rarity?.trim() || "N/A";
  const pokeTraceVariants = card.pokeTrace.variants?.length
    ? card.pokeTrace.variants
    : [
        {
          id: card.id,
          name: card.pokeTrace.variant?.trim() || "Normal",
        },
      ];
  const cardIsSaved = isCardSaved(card.id);
  const portfolioBusy =
    updatingPortfolio || (Boolean(authUser) && loadingPortfolioReferences);
  const portfolioUnavailable =
    Boolean(authUser) && Boolean(portfolioReferencesError);
  const activeFeature = aiFeatures.find(
    (feature) => feature.view === activeView,
  );
  const currentGrokResponse = activeFeature
    ? isDemo
      ? JSON.stringify(
          getDemoFeatureResponse(card, activeFeature.featureKey) ?? {},
        )
      : (grokResponses[activeFeature.featureKey] ?? "")
    : "";
  const currentGrokError = activeFeature
    ? (grokErrors[activeFeature.featureKey] ?? "")
    : "";
  const grokRequest: GrokRequestState = {
    loading: grokLoading,
    error: currentGrokError,
    response: currentGrokResponse,
  };
  const isActiveFeatureLoading = grokLoading;
  const activeFeatureHasResponse = isDemo || Boolean(currentGrokResponse);
  const activeFeatureCreditCost = getFeatureCreditCost(
    activeFeature?.featureKey ?? "",
  );
  const activeFeatureActionDisabled =
    isDemo ||
    !authUser ||
    featureCooldown ||
    loadingSubscription ||
    updatingCredits ||
    !subscription ||
    creditsRemaining < activeFeatureCreditCost ||
    isActiveFeatureLoading;
  const shouldAddCredits =
    !isDemo &&
    Boolean(authUser) &&
    Boolean(subscription) &&
    !loadingSubscription &&
    !updatingCredits &&
    creditsRemaining < activeFeatureCreditCost;

  function renderFeatureHeader(errorMessage = currentGrokError) {
    if (!activeFeature || !card) return null;

    return (
      <CardFeatureHeader
        card={card}
        cardNumber={activeView === "prices" ? displayedCardNumber : undefined}
        color={activeFeature.color}
        label={activeFeature.title}
        actionLabel={
          shouldAddCredits
            ? "Add credits"
            : getFeatureCreditLabel(activeFeature.featureKey)
        }
        actionLoading={
          authLoading || loadingSubscription || isActiveFeatureLoading
        }
        actionLoadingMessage={
          isActiveFeatureLoading ? (
            <GrokLoadingState>{activeFeature.loadingMessage}</GrokLoadingState>
          ) : undefined
        }
        actionDisabled={shouldAddCredits ? false : activeFeatureActionDisabled}
        onAction={
          shouldAddCredits
            ? () => navigate("/profile")
            : () => void activeFeature.onOpen()
        }
        errorMessage={errorMessage}
        authActions={
          !authUser && !authLoading ? (
            <CardFeatureAuthActions
              color={activeFeature.color}
              onSignup={() => navigate("/signup")}
              onLogin={() => setShowLoginModal(true)}
            />
          ) : undefined
        }
      />
    );
  }

  const gradingCalculator = (
    <GradingCalculator
      currency={card.pokeTrace.currency}
      hidden={
        DISABLE_CARD_AI_ANALYSIS
          ? selectedPanel !== "calculator"
          : !gradingCalculatorOpen
      }
      key={card.id}
      prices={card.pokeTrace.prices}
    />
  );

  // RENDERING
  return (
    <DetailsPage
      breadcrumbs={[
        { label: "Cards", to: "/search" },
        {
          label: card.set.name,
          to: `/set?set=${encodeURIComponent(card.set.name)}`,
        },
        { label: breadcrumbCardLabel },
      ]}
      busy={refreshingCard}
      className="card-view card-view--poketrace ui-render-fade"
      content={
        <div className="card-view__market-content">
          {cardLoadFailed && (
            <div
              className="card-view__data-error default-container"
              role="alert"
            >
              <span>Card details couldn’t be refreshed.</span>
              <Button
                fill="ghost"
                fitContent
                size="medium"
                onClick={retryCardRequest}
              >
                Retry
              </Button>
            </div>
          )}
          <PokeTraceMarketPrices
            cardId={card.id}
            data={card.pokeTrace}
            dataPending={refreshingCard}
            dataRequestFailed={cardLoadFailed}
            gradingCalculatorOpen={gradingCalculatorOpen}
            pricingHref={authUser ? "/profile" : "#membership-pricing"}
            hasMarketHistoryAccess={hasMarketHistoryAccess}
            marketHistoryAccessPending={marketHistoryAccessPending}
            onToggleGradingCalculator={
              DISABLE_CARD_AI_ANALYSIS
                ? undefined
                : () => setGradingCalculatorOpen((open) => !open)
            }
            variantLoading={Boolean(loadingVariantId)}
          />
        </div>
      }
      contentClassName="card-view__info-side"
      headerAside={
        pokeTraceVariants.length > 0 ? (
          <SegmentedRadioGroup
            ariaLabel="Card variant"
            className="card-view__variant-selector"
            disabled={Boolean(loadingVariantId)}
            name={`card-variant-${card.id}`}
            onChange={(variantId) => {
              void handleVariantChange(variantId);
            }}
            options={pokeTraceVariants.map((variant) => ({
              label: formatVariantName(variant.name),
              value: variant.id,
            }))}
            value={card.id}
          />
        ) : undefined
      }
      media={
        <>
          {card.image && failedCardImageSrc !== card.image ? (
            <img
              key={card.id}
              className="card-view__image ui-render-fade"
              src={card.image}
              alt={card.name}
              onError={() => setFailedCardImageSrc(card.image ?? null)}
            />
          ) : (
            <div className="card-view__image-placeholder" role="img">
              <Search aria-hidden="true" />
              <span>Card image unavailable</span>
            </div>
          )}
          <div className="card-view__image-controls">
            <AssetSaveActions
              key={card.id}
              item={{ ...card, type: "single" }}
              layout="detail"
              onRequireAuth={() => setShowLoginModal(true)}
              portfolio={{
                saved: cardIsSaved,
                busy: portfolioBusy,
                unavailable: portfolioUnavailable,
                onToggle: handlePortfolioToggle,
              }}
            />
            <div className="card-view__change-card">
              <Button
                ref={cardSearchTriggerRef}
                fill="ghost"
                fullWidth
                size="large"
                onClick={handleEmbeddedSearchToggle}
                aria-expanded={showCardSearch}
              >
                {showCardSearch ? (
                  <>
                    <ArrowUp size={16} strokeWidth={2.25} aria-hidden="true" />
                    <span>Close</span>
                  </>
                ) : (
                  <>
                    <Search size={16} strokeWidth={2.25} aria-hidden="true" />
                    <span>Next Card</span>
                  </>
                )}
              </Button>
            </div>
          </div>
        </>
      }
      mediaClassName="card-view__image-side"
      notice={
        isDemo ? (
          <aside className="card-view__demo-disclaimer" role="note">
            Demo card - data might be outdated.
          </aside>
        ) : undefined
      }
      overlay={
        refreshingCard && !loadingVariantId ? (
          <span
            aria-label="Loading complete card details"
            className="card-view__data-loading"
            role="status"
          />
        ) : undefined
      }
      title={card.name}
      titleMeta={
        <>
          {formattedDisplayedCardNumber && (
            <span
              className="card-view__title-number card-number-badge"
              aria-label={`Card number ${formattedDisplayedCardNumber}`}
            >
              {formattedDisplayedCardNumber}
            </span>
          )}
          <span className="card-view__rarity-badge">
            <Badge
              accent={getRarityBadgeAccent(displayRarity)}
              size="md"
              weight="strong"
            >
              {displayRarity}
            </Badge>
          </span>
        </>
      }
    >
      <EmbeddedCardSearchDialog
        ariaLabel="Switch card"
        isOpen={showCardSearch}
        onClose={closeEmbeddedSearch}
        returnFocusRef={cardSearchTriggerRef}
      />

      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
      />

      {!DISABLE_CARD_AI_ANALYSIS && gradingCalculator}

      <section aria-label="Card insights" className="card-view__analysis-panel">
        <div className="card-view__analysis-divider" aria-hidden="true" />
        <div className="card-view__actions">
          <button
            type="button"
            className={`feature-button${showEbay ? " is-active" : ""}${ebayLoading ? " is-loading" : ""}`}
            style={getCustomColors("teal")}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => setSelectedPanel("ebay")}
            aria-pressed={showEbay}
            aria-busy={ebayLoading}
          >
            <span className="feature-button__icon" aria-hidden="true">
              {ebayLoading ? (
                <span className="feature-button__spinner" />
              ) : (
                <Gavel size={22} strokeWidth={2} />
              )}
            </span>
            <span className="feature-button__text">
              <span className="feature-button__title">Available on Ebay</span>
            </span>
          </button>
          <button
            type="button"
            className={`feature-button${selectedPanel === "tcg" ? " is-active" : ""}${tcgLoading ? " is-loading" : ""}`}
            style={getCustomColors("orange")}
            onClick={() => setSelectedPanel("tcg")}
            aria-pressed={selectedPanel === "tcg"}
            aria-busy={tcgLoading}
          >
            <span className="feature-button__icon" aria-hidden="true">
              {tcgLoading ? (
                <span className="feature-button__spinner" />
              ) : (
                <CircleDollarSign size={22} strokeWidth={2} />
              )}
            </span>
            <span className="feature-button__text">
              <span className="feature-button__title">Available on TCG</span>
            </span>
          </button>
          {DISABLE_CARD_AI_ANALYSIS && (
            <button
              type="button"
              className={`feature-button${selectedPanel === "calculator" ? " is-active" : ""}`}
              style={getCustomColors("pink")}
              onClick={() => setSelectedPanel("calculator")}
              aria-pressed={selectedPanel === "calculator"}
            >
              <span className="feature-button__icon" aria-hidden="true">
                <Calculator size={22} strokeWidth={2} />
              </span>
              <span className="feature-button__text">
                <span className="feature-button__title">
                  Grading calculator
                </span>
              </span>
            </button>
          )}
          {!DISABLE_CARD_AI_ANALYSIS &&
            aiFeatures.map((aiFeature) => {
              const Icon = aiFeature.icon;
              const isFeatureLoading =
                activeView === aiFeature.view && grokLoading;

              return (
                <button
                  key={aiFeature.view}
                  type="button"
                  className={`feature-button${selectedPanel === "analysis" && activeView === aiFeature.view ? " is-active" : ""}${
                    isFeatureLoading ? " is-loading" : ""
                  }`}
                  style={getCustomColors(aiFeature.color)}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    setSelectedPanel("analysis");
                    setActiveView(aiFeature.view);
                  }}
                  disabled={grokLoading && activeView !== aiFeature.view}
                  aria-pressed={
                    selectedPanel === "analysis" &&
                    activeView === aiFeature.view
                  }
                  aria-busy={isFeatureLoading}
                >
                  <span className="feature-button__icon" aria-hidden="true">
                    {isFeatureLoading ? (
                      <span className="feature-button__spinner" />
                    ) : (
                      <Icon size={22} strokeWidth={2} />
                    )}
                  </span>
                  <span className="feature-button__text">
                    <span className="feature-button__title">
                      {aiFeature.title}
                    </span>
                    <span className="feature-button__description">
                      {aiFeature.description}
                    </span>
                  </span>
                </button>
              );
            })}
        </div>

        {DISABLE_CARD_AI_ANALYSIS && gradingCalculator}

        <div
          className="card-view__marketplace-panel ui-render-fade"
          hidden={selectedPanel !== "tcg"}
        >
          <TcgExplorerSection
            key={card.id}
            cardId={card.id}
            cardName={card.name}
            cardNumber={formatCardNumber(card)}
            setName={card.set?.name}
            printing={card.pokeTrace?.variant}
            isDemo={isDemo}
            demoResponse={isDemo ? card.tcg_listings : undefined}
            onLoadingChange={setTcgLoading}
          />
        </div>
        {/* Tab changes preserve eBay's independent request and results. */}
        <div
          className="card-view__ebay-panel card-view__marketplace-panel ui-render-fade"
          hidden={!showEbay}
        >
          <EbaySection
            onLoadingChange={setEbayLoading}
            key={card.id}
            cardId={card.id}
            cardName={card.name}
            cardNumber={formatCardNumber(card)}
            setName={card.set?.name}
            isDemo={isDemo}
            demoResponse={isDemo ? card.ebay : undefined}
            demoRawResponse={isDemo ? card.ebay_raw : undefined}
          />
        </div>

        <div
          hidden={selectedPanel !== "analysis"}
          className={`card-view__page${
            activeView === "prices" ? " card-view__page--prices" : ""
          }`}
          aria-live="polite"
        >
          {!DISABLE_CARD_AI_ANALYSIS &&
            activeFeature &&
            activeView !== "empty_view" && (
              <div
                className="card-view__active-feature ui-render-fade"
                style={getCustomColors(activeFeature.color)}
              >
                {(!activeFeatureHasResponse || currentGrokError) &&
                  renderFeatureHeader()}
                <div
                  className="card-view__active-variants card-feature-header__variants"
                  id={CARD_FEATURE_VARIANTS_ID}
                />
                <div className="card-view__active-body">
                  {!currentGrokError && activeView === "prices" && (
                    <MarketAnalysisView
                      grokRequest={grokRequest}
                      errorFallback={renderFeatureHeader(FEATURE_ERROR_MESSAGE)}
                    />
                  )}
                  {!currentGrokError && activeView === "worth_grading" && (
                    <WorthGradingView
                      grokRequest={grokRequest}
                      errorFallback={renderFeatureHeader(FEATURE_ERROR_MESSAGE)}
                    />
                  )}
                  {!currentGrokError && activeView === "collector_analysis" && (
                    <CollectorAnalysis
                      grokRequest={grokRequest}
                      errorFallback={renderFeatureHeader(FEATURE_ERROR_MESSAGE)}
                    />
                  )}
                </div>
              </div>
            )}

          {activeView === "empty_view" && (
            <div className="card-view__empty-view" aria-hidden="true"></div>
          )}
        </div>
      </section>

      <div className="card-view__set-top-cards">
        <SetTopCardsGrid setName={card.set?.name} />
      </div>

      {(isDemo || (!authLoading && !authUser)) && (
        <section
          aria-labelledby="demo-pricing-title"
          className="card-view__demo-pricing"
          id="membership-pricing"
        >
          <header className="card-view__demo-pricing-heading">
            <span>Pricing</span>
            <h2 id="demo-pricing-title">Compare plans</h2>
          </header>
          <PricingBar
            currentPlanId={subscription?.planId}
            getPlanAction={(plan) => {
              const isCurrentPlan = subscription?.planId === plan.id;

              return {
                disabled: loadingSubscription || isCurrentPlan,
                label: isCurrentPlan
                  ? "Current plan"
                  : plan.id === "free"
                    ? "Get started"
                    : `Choose ${plan.name}`,
                onClick: () => navigate(authUser ? "/profile" : "/signup"),
              };
            }}
            plans={MEMBERSHIP_PLANS}
          />
        </section>
      )}
    </DetailsPage>
  );
}

export default function PokemonDetails() {
  const { id } = useParams();

  // A route-ID change represents a different card. Remounting resets every
  // card-specific analysis/request state and runs all request cleanup before
  // the next card can render.
  return <PokemonDetailsForCard key={id ?? "missing-card"} />;
}
