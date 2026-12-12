import { client, textOf } from "../lib/claude.js";

// The one place in the app where model IDs are written out: we are comparing them.
// Prices are US dollars per million tokens (input, output), 31 Oct 2026.
const MODELS = [
  { id: "claude-haiku-5-5", input: 0.1, output: 0.5 },
  { id: "claude-sonnet-5-5", input: 2, output: 10 },
  { id: "claude-opus-5-5", input: 4, output: 20 },
] as const;

const TASK =
  "In two sentences, explain to a new student what a 'code freeze' means for our release dates.";

for (const model of MODELS) {
  const started = performance.now();
  const response = await client.messages.create({
    model: model.id,
    max_tokens: 1000,
    messages: [{ role: "user", content: TASK }],
  });
  const seconds = (performance.now() - started) / 1000;

  const { input_tokens, output_tokens } = response.usage;
  const cost = (input_tokens * model.input + output_tokens * model.output) / 1_000_000;

  console.log(`\n=== ${model.id} · ${seconds.toFixed(1)} s · ${input_tokens} in / ${output_tokens} out · $${cost.toFixed(5)}`);
  console.log(textOf(response));
}
