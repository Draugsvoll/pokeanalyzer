export type NewsGenerationResult<Payload> =
  { ok: true; payload: Payload } | { ok: false; error: Error };

export type NewsGenerationTask<Payload> = {
  name: string;
  generate: () => Promise<NewsGenerationResult<Payload>>;
  save: (payload: Payload) => Promise<Error | null>;
  skip?: boolean;
};

export type NewsGenerationFailure = {
  name: string;
  error: Error;
};

async function runNewsGenerationTask<Payload>(
  task: NewsGenerationTask<Payload>,
): Promise<NewsGenerationFailure | null> {
  if (task.skip) return null;

  let result: NewsGenerationResult<Payload>;
  try {
    result = await task.generate();
  } catch (error) {
    return {
      name: task.name,
      error: error instanceof Error ? error : new Error(String(error)),
    };
  }
  if (!result.ok) return { name: task.name, error: result.error };

  try {
    const error = await task.save(result.payload);
    return error ? { name: task.name, error } : null;
  } catch (error) {
    return {
      name: task.name,
      error: error instanceof Error ? error : new Error(String(error)),
    };
  }
}

export async function runNewsGenerationWorkflow<
  GeneralNewsPayload,
  MarketSummaryPayload,
  RecentAuctionsPayload = never,
>(
  generalNews: NewsGenerationTask<GeneralNewsPayload>,
  marketSummary: NewsGenerationTask<MarketSummaryPayload>,
  recentAuctions?: NewsGenerationTask<RecentAuctionsPayload>,
): Promise<NewsGenerationFailure[]> {
  const failures: NewsGenerationFailure[] = [];

  const generalNewsFailure = await runNewsGenerationTask(generalNews);
  if (generalNewsFailure) failures.push(generalNewsFailure);

  const marketSummaryFailure = await runNewsGenerationTask(marketSummary);
  if (marketSummaryFailure) failures.push(marketSummaryFailure);

  if (recentAuctions) {
    const recentAuctionsFailure = await runNewsGenerationTask(recentAuctions);
    if (recentAuctionsFailure) failures.push(recentAuctionsFailure);
  }

  return failures;
}
