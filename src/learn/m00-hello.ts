import { client, MODEL, textOf } from "../lib/claude.js";

const response = await client.messages.create({
  model: MODEL,
  max_tokens: 1000,
  output_config: { effort: "low" },
  messages: [
    { role: "user", content: "Say hello to the Lumen Stays delivery team in one sentence." },
  ],
});

console.log(textOf(response));
console.log(response.usage);
