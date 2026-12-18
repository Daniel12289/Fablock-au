import { z } from "zod";
import superjson from "superjson";
export const schema = z.object({
  messages: z.array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().min(1).max(4000) })).min(1).max(20),
});
export type InputType = z.infer<typeof schema>;
export type OutputType = { reply: string };
export const postChat = async (body: InputType, init?: RequestInit): Promise<OutputType> => {
  const validated = schema.parse(body);
  const response = await fetch("/api/chat", { method: "POST", body: superjson.stringify(validated), ...init, headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) } });
  const raw = await response.text();
  const data = superjson.parse<OutputType | { error: string }>(raw);
  if (!response.ok) throw new Error("error" in data ? data.error : "AI service unavailable.");
  return data as OutputType;
};
