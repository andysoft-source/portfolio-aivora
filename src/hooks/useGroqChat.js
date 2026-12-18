import { useCallback, useRef, useState } from 'react';

const MODEL = 'openai/gpt-oss-20b';
const TEMPERATURE = 0.4;
const MAX_TOKENS = 300;
const MAX_HISTORY = 4;

function classifyRateLimit(body) {
  let message = String(body || '').toLowerCase();

  try {
    const data = JSON.parse(body);
    if (data?.error?.message) message = data.error.message.toLowerCase();
    if (data?.error?.type === 'tokens') {
      if (message.includes('per day') || message.includes('(tpd)')) return 'rateLimitTpd';
      return 'rateLimitTpm';
    }
    if (data?.error?.type === 'requests') {
      if (message.includes('per day') || message.includes('(rpd)')) return 'rateLimitRpd';
      return 'rateLimitRpm';
    }
  } catch {
    // keep raw body text
  }

  if (message.includes('tokens per day') || message.includes('(tpd)')) return 'rateLimitTpd';
  if (message.includes('requests per day') || message.includes('(rpd)')) return 'rateLimitRpd';
  if (message.includes('tokens per minute') || message.includes('(tpm)')) return 'rateLimitTpm';
  if (message.includes('requests per minute') || message.includes('(rpm)')) return 'rateLimitRpm';

  return 'rateLimit';
}

function classifyError(status, body) {
  const lower = String(body || '').toLowerCase();
  if (status === 429 || lower.includes('rate_limit')) return classifyRateLimit(body);
  if (status === 401 || lower.includes('invalid api key') || lower.includes('invalid_api_key')) {
    return 'invalidApiKey';
  }
  if (lower.includes('not configured') || lower.includes('missing')) return 'missingApiKey';
  return 'generic';
}

export function useGroqChat(systemPrompt) {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const conversationRef = useRef([]);
  const isLoadingRef = useRef(false);

  const sendMessage = useCallback(async (content) => {
    if (isLoadingRef.current) return;

    const userMessage = { role: 'user', content };
    conversationRef.current = [...conversationRef.current, userMessage];
    setMessages([...conversationRef.current]);
    setIsLoading(true);
    isLoadingRef.current = true;
    setError(null);

    try {
      const response = await fetch('/api/groq', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: MODEL,
          temperature: TEMPERATURE,
          max_tokens: MAX_TOKENS,
          messages: [
            { role: 'system', content: systemPrompt },
            ...conversationRef.current.slice(-MAX_HISTORY),
          ],
        }),
      });

      if (!response.ok) {
        const errText = await response.text().catch(() => '');
        const err = new Error(errText);
        err.code = classifyError(response.status, errText);
        throw err;
      }

      const data = await response.json();
      const assistantMessage = {
        role: 'assistant',
        content: data.choices[0].message.content,
      };
      conversationRef.current = [...conversationRef.current, assistantMessage];
      setMessages([...conversationRef.current]);
    } catch (err) {
      if (err instanceof TypeError) {
        setError('network');
      } else if (err && typeof err === 'object' && 'code' in err) {
        setError(err.code);
      } else {
        setError('generic');
      }
    } finally {
      setIsLoading(false);
      isLoadingRef.current = false;
    }
  }, [systemPrompt]);

  const clearMessages = useCallback(() => {
    conversationRef.current = [];
    isLoadingRef.current = false;
    setMessages([]);
    setIsLoading(false);
    setError(null);
  }, []);

  return { messages, sendMessage, isLoading, error, clearMessages };
}
 