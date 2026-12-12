import Anthropic from "@anthropic-ai/sdk";
import { client, MODEL, textOf } from "../lib/claude.js";
import { loadTickets } from "../lib/data.js";

// 1. Describe the tool. Claude only ever sees this definition, never your function.
const tools: Anthropic.Tool[] = [
  {
    name: "get_ticket",
    description:
      "Gets one ticket from the Lumen Stays backlog by its ID, with title, state, severity, " +
      "release, assignee and description. Use it whenever the user names a ticket ID such as LUM-104.",
    input_schema: {
      type: "object",
      properties: { id: { type: "string", description: "Ticket ID, for example LUM-104" } },
      required: ["id"],
    },
  },
];

// 2. Your code runs the tool. Claude never executes anything itself.
async function runTool(name: string, input: unknown): Promise<string> {
  if (name !== "get_ticket") throw new Error(`Unknown tool ${name}`);
  const { id } = input as { id: string };
  const ticket = (await loadTickets()).find((t) => t.id === id.toUpperCase());
  if (!ticket) throw new Error(`No ticket with ID ${id}`);
  return JSON.stringify(ticket);
}

// 3. The loop: send, run any tool calls, send the results back, repeat.
const messages: Anthropic.MessageParam[] = [
  { role: "user", content: "Is LUM-108 going to make APP-4.2.0? What is holding it up?" },
];

for (let turn = 1; turn <= 10; turn++) {
  const response = await client.messages.create({ model: MODEL, max_tokens: 4000, tools, messages });
  console.log(`turn ${turn}: stop_reason = ${response.stop_reason}`);

  // Keep the whole assistant turn (text, tool calls, thinking) in the history.
  messages.push({ role: "assistant", content: response.content });

  if (response.stop_reason === "end_turn") {
    console.log("\n" + textOf(response));
    break;
  }
  if (response.stop_reason !== "tool_use") {
    console.log("Stopped for another reason; see stop_reason above.");
    break;
  }

  // Answer every tool call in ONE user message.
  const results: Anthropic.ToolResultBlockParam[] = [];
  for (const block of response.content) {
    if (block.type !== "tool_use") continue;
    console.log(`  Claude asked for ${block.name}(${JSON.stringify(block.input)})`);
    try {
      results.push({ type: "tool_result", tool_use_id: block.id, content: await runTool(block.name, block.input) });
    } catch (error) {
      results.push({ type: "tool_result", tool_use_id: block.id, content: String(error), is_error: true });
    }
  }
  messages.push({ role: "user", content: results });
}
