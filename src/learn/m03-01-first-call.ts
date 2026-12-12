import { client, MODEL } from "../lib/claude.js";
import { loadTickets } from "../lib/data.js";

// Pick one real ticket from the sample data and ask Claude to review its wording.
const ticket = (await loadTickets()).find((t) => t.id === "LUM-106")!;

const response = await client.messages.create({
  model: MODEL,
  max_tokens: 2000,
  system: "You are a terse delivery lead. Give feedback in one paragraph.",
  messages: [
    {
      role: "user",
      content: `Review this bug ticket. Is it ready for the squad to pick up?\n\n${ticket.title}\n${ticket.description}`,
    },
  ],
});

// response.content is a list of blocks, not a string. Print only the text blocks.
for (const block of response.content) {
  if (block.type === "text") console.log(block.text);
}

console.log("\nstop_reason:", response.stop_reason);
console.log("usage:", response.usage.input_tokens, "in /", response.usage.output_tokens, "out");
