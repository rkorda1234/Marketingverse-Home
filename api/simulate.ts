import { GoogleGenAI } from '@google/genai';
import { guard, json, geminiKey } from './_guard';

// Prompts live on the server. The browser only sends which demo to run and the
// visitor's text, so this endpoint can't be used as a general-purpose Gemini proxy.
const WORKFLOW_PROMPTS: Record<string, string> = {
  'lead-triage':
    "You are an AI Lead Triage agent. Analyze the following lead message. Categorize 'Sentiment', 'Urgency' (1-10), 'Service Needed', and provide a 'Suggested Next Step'. Output as a clean summary.",
  'visual-concept':
    'You are a brand creative director. Describe a high-fidelity professional brand mood board and product concept (palette, typography, imagery, mood, 3 social post ideas) for the following brief.',
  'content-architect':
    'You are a Content Strategist. Based on this topic, provide: 1. A catchy Blog Title, 2. Three Instagram Reel hooks, and 3. A Twitter/X thread outline. Keep it punchy and viral.',
};

const SCOPE_NOTE =
  '\n\nOnly respond to marketing or business requests. If the input is unrelated (coding, homework, long documents, etc.), reply with one short sentence saying this demo only handles marketing workflows.';

const MAX_INPUT_CHARS = 500;

export default async function handler(req: Request): Promise<Response> {
  const checked = await guard(req);
  if ('reject' in checked) return checked.reject;

  const { workflowId, input } = checked.body ?? {};

  const prompt = typeof workflowId === 'string' ? WORKFLOW_PROMPTS[workflowId] : undefined;
  if (!prompt) return json({ error: 'Invalid request.' }, 400);

  if (typeof input !== 'string' || input.trim().length === 0) {
    return json({ error: 'Invalid request.' }, 400);
  }
  if (input.length > MAX_INPUT_CHARS) {
    return json({ error: `Please keep input under ${MAX_INPUT_CHARS} characters.` }, 413);
  }

  const apiKey = geminiKey();
  if (!apiKey) return json({ error: 'Service temporarily unavailable.' }, 503);

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `User Input: ${input}`,
      config: { systemInstruction: prompt + SCOPE_NOTE, temperature: 0.7, maxOutputTokens: 512 },
    });
    return json({ text: response.text ?? '' });
  } catch (err) {
    console.error('simulate: upstream error', err instanceof Error ? err.name : 'unknown');
    return json({ error: 'Service error. Please try again later.' }, 502);
  }
}

export const config = { runtime: 'edge' };
