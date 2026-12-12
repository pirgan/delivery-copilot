import { client, MODEL, textOf } from "../lib/claude.js";
import { loadTickets } from "../lib/data.js";

// --- 1. Web search: Anthropic runs the search; you write no tool code. ---
const search = await client.messages.create({
  model: MODEL,
  max_tokens: 4000,
  tools: [{ type: "web_search_20260209", name: "web_search", max_uses: 3 }],
  messages: [{ role: "user", content: "What is the current Node.js LTS version? One sentence, with the source." }],
});

for (const block of search.content) {
  if (block.type === "server_tool_use") console.log("searched for:", JSON.stringify(block.input));
}
console.log(textOf(search));

// --- 2. Code execution: Claude writes Python and runs it in Anthropic's sandbox. ---
// (A separate request: web search already uses code execution under the hood,
// so the two tools are not declared together.)
const points = (await loadTickets()).map((t) => t.points ?? 0);
const code = await client.messages.create({
  model: MODEL,
  max_tokens: 4000,
  tools: [{ type: "code_execution_20260521", name: "code_execution" }],
  messages: [{
    role: "user",
    content: `These are story points per ticket: ${JSON.stringify(points)}. ` +
      "Use Python to compute the mean, median and standard deviation, ignoring zeros.",
  }],
});

for (const block of code.content) {
  if (block.type === "bash_code_execution_tool_result" && block.content.type === "bash_code_execution_result") {
    console.log("sandbox stdout:\n" + block.content.stdout);
  }
}
console.log(textOf(code));
