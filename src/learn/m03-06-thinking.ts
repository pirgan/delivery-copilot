import { client, MODEL } from "../lib/claude.js";
import { loadReleases, loadTickets } from "../lib/data.js";

const tickets = await loadTickets();
const calendar = await loadReleases();

const question =
  "APP-4.2.0 has a code freeze on 9 Nov. LUM-108 is blocked by LUM-118. " +
  "If LUM-118 takes 3 working days from Monday 2 Nov and LUM-108 then needs 2 days of build " +
  "and 1 day of QA, does LUM-108 make the freeze? Show the dates.";

// Thinking is always on for Opus 5.5. `effort` says how hard to think;
// `display: "summarized"` asks for a readable summary of the reasoning.
for (const effort of ["low", "high"] as const) {
  const started = performance.now();
  const response = await client.messages.create({
    model: MODEL,
    max_tokens: 16000,
    thinking: { type: "adaptive", display: "summarized" },
    output_config: { effort },
    system: `Release calendar: ${JSON.stringify(calendar)}\nTickets: ${JSON.stringify(tickets.filter((t) => t.release === "APP-4.2.0" || t.id === "LUM-118"))}`,
    messages: [{ role: "user", content: question }],
  });
  const seconds = ((performance.now() - started) / 1000).toFixed(1);

  console.log(`\n===== effort: ${effort} · ${seconds} s · ${response.usage.output_tokens} output tokens`);
  for (const block of response.content) {
    if (block.type === "thinking") console.log("[thinking summary]\n" + block.thinking + "\n");
    if (block.type === "text") console.log("[answer]\n" + block.text);
  }
}
