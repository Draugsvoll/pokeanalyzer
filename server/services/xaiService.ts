import { randomUUID } from "node:crypto";

const XAI_RESPONSES_URL = "https://api.x.ai/v1/responses";
type GrokModel = "grok-4.3" | "grok-4.5" | "grok-4.6" | "grok-4.7";
type GrokReasoningEffort = "low" | "medium" | "high" | "xhigh";

const DEFAULT_GROK_MODEL: GrokModel = "grok-4.3";
const DEFAULT_REASONING_EFFORT: GrokReasoningEffort = "medium";
const DEFAULT_INSTRUCTIONS = "Answer clearly";

type GrokResponse = {
  id?: string;
  output_text?: string;
  output?: Array<{
    content?: Array<{
      text?: string;
      type?: string;
    }>;
    type?: string;
  }>;
  error?:
    | {
        code?: string;
        message?: string;
      }
    | string;
};

export type GrokChatOptions = {
  instructions?: string;
  model?: GrokModel;
  reasoningEffort?: GrokReasoningEffort;
  timeoutMs?: number;
  useCodeInterpreter?: boolean;
  store?: boolean;
  signal?: AbortSignal;
};

export type GrokFileAttachment = {
  content: Uint8Array;
  filename: string;
  mimeType?: string;
};

type NormalizedGrokChatOptions = {
  instructions: string;
  model: GrokModel;
  reasoningEffort: GrokReasoningEffort;
  timeoutMs: number;
  useCodeInterpreter: boolean;
  store: boolean;
  signal?: AbortSignal;
};

type GrokTool = { type: "web_search" | "code_interpreter" };

type GrokResponseFormat = {
  format: {
    type: "json_object";
  };
};

type GrokRequestPayload = {
  model: GrokModel;
  temperature: number;
  reasoning: {
    effort: GrokReasoningEffort;
  };
  input: GrokInputMessage[];
  tools: GrokTool[];
  text: GrokResponseFormat;
  store?: boolean;
};

export class GrokApiError extends Error {
  statusCode: number;

  constructor(message: string, statusCode = 500) {
    super(message);
    this.name = "GrokApiError";
    this.statusCode = statusCode;
  }
}

function getXaiApiKey() {
  const apiKey = process.env.XAI_API_KEY?.replace(
    /^(Bearer|Token)\s+/i,
    "",
  ).trim();

  if (!apiKey || apiKey === "your_xai_api_key_here") {
    throw new GrokApiError("AI API key is not configured", 500);
  }

  return apiKey;
}

export async function chat(text: string, options: GrokChatOptions = {}) {
  return requestGrokResponse(
    [
      {
        role: "user",
        content: text,
      },
    ],
    options,
  );
}

export async function chatWithRawResponse(
  text: string,
  options: GrokChatOptions = {},
) {
  return requestGrokResponseWithRaw(
    [
      {
        role: "user",
        content: text,
      },
    ],
    options,
  );
}

export async function chatWithFile(
  text: string,
  attachment: GrokFileAttachment,
  options: GrokChatOptions = {},
) {
  const result = await chatWithFileWithRawResponse(text, attachment, options);
  return result.text;
}

export async function chatWithFileWithRawResponse(
  text: string,
  attachment: GrokFileAttachment,
  options: GrokChatOptions = {},
) {
  const apiKey = getXaiApiKey();
  options.signal?.throwIfAborted();
  const uploadedFileId = await uploadGrokFile(
    attachment,
    apiKey,
    options.signal,
  );

  try {
    return await requestGrokResponseWithRaw(
      [
        {
          role: "user",
          content: [
            { type: "input_text", text },
            // xAI automatically enables attachment search for input_file items.
            { type: "input_file", file_id: uploadedFileId },
          ],
        },
      ],
      options,
    );
  } finally {
    await deleteGrokFile(uploadedFileId, apiKey);
  }
}

type GrokInputMessage = {
  role: "system" | "user";
  content:
    | string
    | Array<
        | { type: "input_text"; text: string }
        | { type: "input_image"; image_url: string }
        | { type: "input_file"; file_id: string }
      >;
};

export async function multimodalChat(
  input: GrokInputMessage[],
  signal?: AbortSignal,
) {
  return requestGrokResponse(input, { signal });
}

const XAI_FILES_URL = "https://api.x.ai/v1/files";
const GROK_FILE_EXPIRY_SECONDS = 60 * 60;

type GrokFileResponse = {
  id?: unknown;
  error?: { code?: string; message?: string } | string;
};

async function uploadGrokFile(
  attachment: GrokFileAttachment,
  apiKey: string,
  signal?: AbortSignal,
): Promise<string> {
  const clientRequestId = randomUUID();
  const startedAt = Date.now();
  const form = new FormData();
  form.append("expires_after", String(GROK_FILE_EXPIRY_SECONDS));
  form.append("purpose", "assistants");
  const bytes = new Uint8Array(attachment.content.byteLength);
  bytes.set(attachment.content);
  form.append(
    "file",
    new Blob([bytes.buffer], {
      type: attachment.mimeType ?? "application/json",
    }),
    attachment.filename,
  );

  console.info("xAI file upload started", {
    clientRequestId,
    filename: attachment.filename,
    bytes: attachment.content.byteLength,
  });

  let response: Response;
  try {
    response = await fetch(XAI_FILES_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "x-client-request-id": clientRequestId,
      },
      body: form,
      signal: signal
        ? AbortSignal.any([signal, AbortSignal.timeout(60_000)])
        : AbortSignal.timeout(60_000),
    });
  } catch (error) {
    console.error("xAI file upload failed before response headers", {
      clientRequestId,
      reachedXai: "unknown",
      durationMs: Date.now() - startedAt,
      error: getRequestErrorDetails(error),
    });
    throw error;
  }

  const responseDetails = getXaiResponseDetails(response);
  console.info("xAI file upload response received", {
    clientRequestId,
    ...responseDetails,
    durationToHeadersMs: Date.now() - startedAt,
  });

  const data = (await response.json().catch(() => ({}))) as GrokFileResponse;
  console.info("xAI file upload finished", {
    clientRequestId,
    ...responseDetails,
    durationMs: Date.now() - startedAt,
    fileId: typeof data.id === "string" ? data.id : null,
  });
  if (!response.ok) {
    const detail = getGrokErrorDetail(data);
    throw new GrokApiError(
      `AI file upload failed${detail ? ` (${detail})` : ""}`,
      response.status,
    );
  }
  if (typeof data.id !== "string" || !data.id) {
    throw new GrokApiError("AI file upload returned no file ID", 502);
  }
  return data.id;
}

async function deleteGrokFile(fileId: string, apiKey: string): Promise<void> {
  try {
    const response = await fetch(
      `${XAI_FILES_URL}/${encodeURIComponent(fileId)}`,
      {
        method: "DELETE",
        headers: { Authorization: `Bearer ${apiKey}` },
        signal: AbortSignal.timeout(15_000),
      },
    );
    if (!response.ok && response.status !== 404) {
      throw new Error(`xAI file deletion returned ${response.status}`);
    }
    if (response.ok) {
      const result = (await response.json().catch(() => null)) as {
        deleted?: unknown;
      } | null;
      if (result?.deleted !== true) {
        throw new Error("xAI file deletion was not confirmed");
      }
    }
  } catch (error) {
    console.warn(
      "AI attachment cleanup failed; the file will expire automatically",
      error instanceof Error ? error.message : String(error),
    );
  }
}

async function requestGrokResponse(
  input: GrokInputMessage[],
  options: GrokChatOptions = {},
) {
  const result = await requestGrokResponseWithRaw(input, options);
  return result.text;
}

async function requestGrokResponseWithRaw(
  input: GrokInputMessage[],
  options: GrokChatOptions = {},
) {
  const apiKey = getXaiApiKey();
  const normalizedOptions = normalizeGrokChatOptions(options);

  return requestGrokResponseOnce(input, apiKey, normalizedOptions);
}

async function requestGrokResponseOnce(
  input: GrokInputMessage[],
  apiKey: string,
  options: NormalizedGrokChatOptions,
) {
  const clientRequestId = randomUUID();
  const startedAt = Date.now();
  const requestSignal = options.signal
    ? AbortSignal.any([options.signal, AbortSignal.timeout(options.timeoutMs)])
    : AbortSignal.timeout(options.timeoutMs);
  const payload = buildGrokRequestPayload(input, options);
  logGrokRequestDebug(payload);

  console.info("xAI response request started", {
    clientRequestId,
    model: options.model,
    reasoningEffort: options.reasoningEffort,
    timeoutMs: options.timeoutMs,
    tools: payload.tools.map((tool) => tool.type),
  });

  let response: Response;
  try {
    response = await fetch(XAI_RESPONSES_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "x-client-request-id": clientRequestId,
      },
      body: JSON.stringify(payload),
      signal: requestSignal,
    });
  } catch (error) {
    console.error("xAI response request failed before response headers", {
      clientRequestId,
      reachedXai: "unknown",
      durationMs: Date.now() - startedAt,
      error: getRequestErrorDetails(error),
    });
    throw error;
  }

  const responseDetails = getXaiResponseDetails(response);
  console.info("xAI response headers received", {
    clientRequestId,
    ...responseDetails,
    durationToHeadersMs: Date.now() - startedAt,
  });

  let data: GrokResponse;
  try {
    data = (await response.json()) as GrokResponse;
  } catch (error) {
    console.error("xAI response body could not be read as JSON", {
      clientRequestId,
      ...responseDetails,
      durationMs: Date.now() - startedAt,
      error: getRequestErrorDetails(error),
    });
    throw error;
  }

  console.info("xAI response body received", {
    clientRequestId,
    ...responseDetails,
    durationMs: Date.now() - startedAt,
    responseId: typeof data.id === "string" ? data.id : null,
  });

  if (!response.ok) {
    const detail = getGrokErrorDetail(data);
    logGrokErrorDebug(data);
    console.error(
      `AI query request failed with status ${response.status}${
        detail ? ` (${detail})` : ""
      }`,
    );
    // 403 from xAI = key rejected / no access to model or feature (not app CORS)
    throw new GrokApiError(
      response.status === 403
        ? "xAI rejected the API key or this model/feature (403)"
        : "AI query request failed",
      response.status,
    );
  }

  const content = getResponseText(data);

  if (!content) {
    console.error("AI returned no text content");
    throw new GrokApiError("AI returned an empty response", 502);
  }

  return { rawResponse: data, text: content };
}

function normalizeGrokChatOptions(
  options: GrokChatOptions,
): NormalizedGrokChatOptions {
  return {
    instructions: options.instructions ?? DEFAULT_INSTRUCTIONS,
    model: options.model ?? DEFAULT_GROK_MODEL,
    reasoningEffort: options.reasoningEffort ?? DEFAULT_REASONING_EFFORT,
    timeoutMs: options.timeoutMs ?? 300_000,
    useCodeInterpreter: options.useCodeInterpreter ?? false,
    store: options.store ?? true,
    signal: options.signal,
  };
}

function buildGrokRequestPayload(
  input: GrokInputMessage[],
  options: NormalizedGrokChatOptions,
): GrokRequestPayload {
  return {
    model: options.model,
    temperature: 0.0,
    reasoning: {
      effort: options.reasoningEffort,
    },
    input: buildGrokInput(input, options.instructions),
    tools: [
      { type: "web_search" },
      ...(options.useCodeInterpreter
        ? [{ type: "code_interpreter" } as const]
        : []),
    ],
    text: {
      format: {
        type: "json_object",
      },
    },
    ...(options.store ? {} : { store: false }),
  };
}

function buildGrokInput(
  input: GrokInputMessage[],
  instructions: string,
): GrokInputMessage[] {
  return [{ role: "system", content: instructions }, ...input];
}

function getResponseText(data: GrokResponse) {
  if (data.output_text) {
    return data.output_text.trim();
  }

  const output = data.output ?? [];
  for (let index = output.length - 1; index >= 0; index -= 1) {
    const item = output[index];
    if (item.type !== "message") continue;

    const outputText = item.content?.find(
      (content) => content.type === "output_text",
    );
    if (outputText?.text) return outputText.text.trim();
  }

  return "";
}

function getGrokErrorDetail(data: Pick<GrokResponse, "error">) {
  if (typeof data.error === "string") return data.error;

  return [data.error?.code, data.error?.message].filter(Boolean).join(": ");
}

function getXaiResponseDetails(response: Response) {
  return {
    status: response.status,
    reachedXai: true,
    serverRequestId:
      response.headers.get("x-request-id") ??
      response.headers.get("request-id") ??
      response.headers.get("x-spacexsi-request-id") ??
      response.headers.get("x-xai-request-id"),
  };
}

function getRequestErrorDetails(error: unknown) {
  if (error instanceof Error) {
    return { name: error.name, message: error.message };
  }
  return { message: String(error) };
}

function logGrokRequestDebug(payload: GrokRequestPayload) {
  if (process.env.DEBUG_LOCALLY !== "true") return;

  console.log("xAI request payload shape", {
    model: payload.model,
    input: payload.input.map((message) => ({
      role: message.role,
      contentType: Array.isArray(message.content) ? "array" : "string",
      contentLength: Array.isArray(message.content)
        ? message.content.length
        : message.content.length,
    })),
    tools: payload.tools.map((tool) => tool.type),
    responseFormat: payload.text.format.type,
  });
}

function logGrokErrorDebug(data: GrokResponse) {
  if (process.env.DEBUG_LOCALLY !== "true") return;

  console.log("xAI error response body", data);
}
