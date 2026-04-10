const OLLAMA_BASE_URL = process.env.EXPO_PUBLIC_OLLAMA_BASE_URL || 'http://10.0.2.2:11434';
const OLLAMA_MODEL = process.env.EXPO_PUBLIC_OLLAMA_MODEL || 'gemma4:31b-cloud';
const REQUEST_TIMEOUT_MS = 120000;

function buildSystemPrompt() {
  return [
    'You are a recycling guide assistant for a mobile app.',
    'Identify the item from the image and explain how to recycle it.',
    'Keep answers practical and short.',
    'Always include:',
    '1) Item name',
    '2) Bin type (paper/plastic/metal/glass/organic/e-waste/general waste)',
    '3) Prep steps before disposal',
    '4) Local rule reminder: users should verify city-specific recycling rules.',
  ].join('\n');
}

export async function askOllamaRecycle({ base64Image, userPrompt }) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  let response;
  try {
    response = await fetch(`${OLLAMA_BASE_URL}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      signal: controller.signal,
      body: JSON.stringify({
        model: OLLAMA_MODEL,
        stream: false,
        messages: [
          {
            role: 'system',
            content: buildSystemPrompt(),
          },
          {
            role: 'user',
            content:
              userPrompt || 'Please identify this item and tell me the correct recycling method.',
            images: [base64Image],
          },
        ],
      }),
    });
  } catch (error) {
    if (error?.name === 'AbortError') {
      throw new Error(
        'Request timed out after 120s. Try again with better network or a simpler image.'
      );
    }

    throw new Error(
      `Network error: cannot reach Ollama at ${OLLAMA_BASE_URL}. Ensure Ollama is listening on 0.0.0.0:11434 and firewall allows TCP 11434.`
    );
  } finally {
    clearTimeout(timeout);
  }

  if (!response.ok) {
    const message = await response.text();
    throw new Error(`Ollama error ${response.status}: ${message}`);
  }

  const data = await response.json();
  return data?.message?.content || 'No response from model.';
}

export const ollamaConfig = {
  baseUrl: OLLAMA_BASE_URL,
  model: OLLAMA_MODEL,
};
