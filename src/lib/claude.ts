import Anthropic from "@anthropic-ai/sdk";

// One client for the whole app. It reads ANTHROPIC_API_KEY from the
// environment; the npm scripts load it from .env.local with --env-file.
export const client = new Anthropic();

// The main model. Change it here and the whole app follows.
export const MODEL = "claude-opus-5-5";

// A cheaper, faster model for bulk jobs and graders.
export const FAST_MODEL = "claude-haiku-5-5";

/** Join every text block of a response into one string. */
export function textOf(message: Anthropic.Message | Anthropic.Beta.BetaMessage): string {
  let text = "";
  for (const block of message.content) {
    if (block.type === "text") text += block.text;
  }
  return text;
}
