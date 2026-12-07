import { SIMPLE_AI_SYSTEM_PROMPT } from "@/lib/constants";
import { groq } from "@ai-sdk/groq";
import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  stepCountIs,
  streamText,
  toUIMessageStream,
  UIMessage,
} from "ai";

export async function POST(request: Request) {
  const {
    messages,
    modelSelected,
  }: { messages: UIMessage[]; modelSelected: string } = await request.json();

  const result = streamText({
    model: groq(modelSelected),
    system: SIMPLE_AI_SYSTEM_PROMPT,
    messages: await convertToModelMessages(messages),
    stopWhen: stepCountIs(5),
    maxRetries: 1,
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  });
}
