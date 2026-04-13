import Anthropic from "@anthropic-ai/sdk";
import { readFileSync } from "fs";
import { join } from "path";

let _client: Anthropic | null = null;

function loadApiKeyFromEnvFile(): string | undefined {
  try {
    const envPath = join(process.cwd(), ".env.local");
    const content = readFileSync(envPath, "utf8");
    const match = content.match(/^ANTHROPIC_API_KEY=(.+)$/m);
    return match ? match[1].trim() : undefined;
  } catch {
    return undefined;
  }
}

function getAnthropicClient(): Anthropic {
  if (!_client) {
    const apiKey = process.env.ANTHROPIC_API_KEY || loadApiKeyFromEnvFile();
    if (!apiKey) {
      throw new Error("ANTHROPIC_API_KEY is not set. Check your .env.local file.");
    }
    _client = new Anthropic({
      apiKey,
      defaultHeaders: { "anthropic-beta": "prompt-caching-2024-07-31" },
    });
  }
  return _client;
}

export default getAnthropicClient;
