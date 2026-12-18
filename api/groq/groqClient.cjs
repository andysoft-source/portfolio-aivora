const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';
const DEFAULT_MODEL = 'openai/gpt-oss-20b';

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getApiKeyFallbackOrder(env = process.env) {
  const primary = env.GROQ_API_KEY?.trim();
  const numbered = [1, 2, 3, 4]
    .map((n) => env[`GROQ_API_KEY${n}`]?.trim())
    .filter(Boolean);

  if (!primary && numbered.length === 0) return [];

  const order = [];
  if (primary) order.push(primary);
  order.push(...numbered);
  if (primary) order.push(primary);

  const unique = [];
  const seen = new Set();
  for (const key of order) {
    if (key && !seen.has(key)) {
      seen.add(key);
      unique.push(key);
    }
  }

  return unique;
}

function isTokenRateLimit(status, data) {
  if (status !== 429) return false;

  const error = data?.error;
  if (!error) return false;

  if (error.type === 'tokens') return true;

  const message = String(error.message || '').toLowerCase();
  return (
    message.includes('tokens per minute') ||
    message.includes('tokens per day') ||
    message.includes('(tpm)') ||
    message.includes('(tpd)')
  );
}

function isTpmRateLimit(status, data) {
  if (!isTokenRateLimit(status, data)) return false;

  const message = String(data?.error?.message || '').toLowerCase();
  return (
    (data?.error?.type === 'tokens' &&
      !message.includes('per day') &&
      !message.includes('(tpd)')) ||
    message.includes('tokens per minute') ||
    message.includes('(tpm)')
  );
}

function parseRetryAfterSeconds(response, data) {
  const header = response.headers.get('retry-after');
  if (header) {
    const seconds = Number(header);
    if (!Number.isNaN(seconds) && seconds > 0) {
      return Math.min(Math.ceil(seconds), 60);
    }
  }

  const message = String(data?.error?.message || '');
  const match = message.match(/try again in ([\d.]+)s/i);
  if (match) {
    return Math.min(Math.ceil(Number(match[1])), 60);
  }

  return 20;
}

function buildPayload(body = {}) {
  const {
    model = DEFAULT_MODEL,
    messages,
    temperature = 0.4,
    max_tokens = 450,
  } = body;

  const payload = { model, messages, temperature, max_tokens };

  if (String(model).startsWith('groq/compound')) {
    payload.compound_custom = { tools: { enabled_tools: [] } };
  }

  return payload;
}

async function callGroq(apiKey, payload) {
  const response = await fetch(GROQ_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));

  return { response, data };
}

async function completeChat(body, env = process.env) {
  const keys = getApiKeyFallbackOrder(env);
  if (keys.length === 0) {
    return {
      status: 500,
      data: { error: 'GROQ_API_KEY is not configured' },
    };
  }

  if (!Array.isArray(body?.messages) || body.messages.length === 0) {
    return {
      status: 400,
      data: { error: 'messages array is required' },
    };
  }

  const payload = buildPayload(body);
  let lastResult = null;

  for (let i = 0; i < keys.length; i += 1) {
    let result = await callGroq(keys[i], payload);
    lastResult = result;

    if (result.response.ok) {
      return { status: 200, data: result.data };
    }

    if (isTpmRateLimit(result.response.status, result.data)) {
      const waitSeconds = parseRetryAfterSeconds(result.response, result.data);
      await sleep(waitSeconds * 1000);

      result = await callGroq(keys[i], payload);
      lastResult = result;

      if (result.response.ok) {
        return { status: 200, data: result.data };
      }
    }

    const hasMoreKeys = i < keys.length - 1;
    if (!hasMoreKeys || !isTokenRateLimit(result.response.status, result.data)) {
      break;
    }
  }

  let status = lastResult.response.status;
  const groqCode = lastResult.data?.error?.code;
  if (status === 404 && groqCode === 'model_not_found') {
    status = 400;
  }

  return {
    status,
    data: lastResult.data,
  };
}

module.exports = {
  completeChat,
  getApiKeyFallbackOrder,
  isTokenRateLimit,
};
