import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { generateId, type UIMessage } from "ai";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function stringToUIMessage(
  content: string,
  role: "user" | "assistant" | "system" = "user",
): UIMessage {
  return {
    id: generateId(),
    role,
    parts: [
      {
        type: "text",
        text: content,
      },
    ],
  };
}

export function randomKey() {
  return Math.random().toString(36).substring(2, 15);
}
