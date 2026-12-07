import { ButtonSuggestionProps } from "./ui";

export type ChatSuggestionData = Omit<
  ButtonSuggestionProps,
  "sendSuggestion" | "icon"
> & { key: string; iconName?: string };
