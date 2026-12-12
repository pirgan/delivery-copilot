import { betaZodTool } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";
import { client, MODEL, textOf } from "../lib/claude.js";
import { loadTickets } from "../lib/data.js";

// Same tool as m03-04, but the schema comes from Zod and the SDK runs the loop.
const getTicket = betaZodTool({
  name: "get_ticket",
  description:
    "Gets one ticket from the Lumen Stays backlog by its ID, with title, state, severity, " +
    "release, assignee and description. Use it whenever the user names a ticket ID such as LUM-104.",
  inputSchema: z.object({ id: z.string().describe("Ticket ID, for example LUM-104") }),
  run: async ({ id }) => {
    const ticket = (await loadTickets()).find((t) => t.id === id.toUpperCase());
    if (!ticket) throw new Error(`No ticket with ID ${id}`); // becomes an is_error result
    return JSON.stringify(ticket);
  },
});

// Awaiting the runner runs every turn until Claude stops asking for tools.
const final = await client.beta.messages.toolRunner({
  model: MODEL,
  max_tokens: 4000,
  tools: [getTicket],
  messages: [{ role: "user", content: "Compare LUM-108 and LUM-118. Which one should we chase first?" }],
});

console.log(textOf(final));
