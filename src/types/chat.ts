import { RefObject } from "react";
import { ChatSuggestionData } from "./data";
import { DropdownOptions } from "./ui";
import { ChatStatus, UIMessage } from "ai";

export type ChatboxAITextboxProps = {
  suffixKey: string;
  moduleName?: string;
  inputRef: RefObject<HTMLTextAreaElement | null>;
  textboxValue: string;
  setTextboxValue: (value: string) => void;
  modelList: DropdownOptions[];
  modelSelected: string;
  modelSelectedCallback: (value: string) => void;
  runningRequest: boolean;
  submitRequest: (e: React.FormEvent<HTMLFormElement>) => void;
  cancelRequest: () => void;
};

export type ChatAIHeaderProps = {
  icon?: React.ReactNode | null;
  title: string;
};

export type ChatAIStartSuggestionsProps = {
  suffixKey: string;
  suggestions: ChatSuggestionData[];
  sendSuggestion: (suggestion: string) => void;
};

export type ChatAIConversationProps = {
  isRunning: boolean;
  initialPrompt: string;
  status?: ChatStatus;
  messages: UIMessage[];
};

export type ChatAIMessageDefaultWrapperProps = {
  role: "system" | "user" | "assistant";
  children: React.ReactNode;
};

export type ChatAIMessageDefaultProps = {
  message: UIMessage;
  isStreaming: boolean;
};

export type ChatAIMessageErrorProps = {
  error: string;
};
