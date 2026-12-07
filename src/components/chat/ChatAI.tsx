"use client";

import { useChat } from "@ai-sdk/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import ChatHeader from "./ChatHeader";
import ChatAIStartSuggestions from "./ChatAIStartSuggestions";
import {
  SIMPLE_AI_CHAT_KEY,
  SIMPLE_AI_MODULE_NAME,
  travelAIModels,
  travelAISuggestions,
} from "@/lib/constants";
import ChatAIConversation from "./ChatAIConversation";
import ChatAITextbox from "./ChatAITextbox";

const ChatAI: React.FC = () => {
  const [prompt, setPrompt] = useState("");
  const [initialPrompt, setInitialPrompt] = useState("");
  const [modelSelected, setModelSelected] = useState(travelAIModels[0].value);
  const chatAITextboxRef = useRef<HTMLTextAreaElement | null>(null);
  const { id, messages, sendMessage, status, stop } = useChat({
    onError: (error) => {
      console.error(
        error.message.length > 0
          ? error.message
          : "An error occured, please try again later.",
      );
    },
  });

  const isRunning = useMemo(() => {
    return status === "streaming" || status === "submitted";
  }, [status]);

  const fillAISuggestion = useCallback((suggestion: string) => {
    setPrompt(suggestion);
    chatAITextboxRef.current?.focus();
    requestAnimationFrame(() =>
      chatAITextboxRef.current?.setSelectionRange(
        suggestion.length,
        suggestion.length,
      ),
    );
  }, []);

  const submitMessage = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const currentPrompt = prompt.trim();
      if (isRunning || !currentPrompt.length) {
        return;
      }
      setPrompt("");
      if (currentPrompt && !initialPrompt) {
        setInitialPrompt(currentPrompt);
      }
      await sendMessage({ text: currentPrompt }, { body: { modelSelected } });
    },
    [isRunning, modelSelected, prompt, sendMessage, initialPrompt],
  );

  const stopRequest = useCallback(() => {
    stop();
  }, [stop]);

  useEffect(() => {
    console.log("CHAT AI STATUS", status);
    console.log("CHAT AI IS_RUNNING", isRunning);
    console.log("CHAT AI MESSAGES", messages);
    console.log("CHAT AI ID", id);
  }, [id, messages, status, isRunning]);

  return (
    <div className="flex min-h-0 min-w-0 flex-1 flex-col bg-white lg:my-2 lg:mr-2 lg:rounded-xl lg:shadow-xs lg:ring-1 lg:ring-neutral-950/10 dark:bg-neutral-900 dark:lg:ring-neutral-800">
      <ChatHeader title="AI is here to help you!" />
      <div className="relative flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain">
        <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 md:px-8">
          {!!initialPrompt ? (
            <ChatAIConversation
              initialPrompt={initialPrompt}
              isRunning={isRunning}
              status={status}
              messages={messages}
            />
          ) : (
            <ChatAIStartSuggestions
              suffixKey={SIMPLE_AI_CHAT_KEY}
              suggestions={travelAISuggestions}
              sendSuggestion={fillAISuggestion}
            />
          )}
        </div>
      </div>
      <div className="shrink-0 px-4 py-2 md:px-8">
        <ChatAITextbox
          inputRef={chatAITextboxRef}
          suffixKey={SIMPLE_AI_CHAT_KEY}
          moduleName={SIMPLE_AI_MODULE_NAME}
          textboxValue={prompt}
          setTextboxValue={setPrompt}
          modelList={travelAIModels}
          modelSelected={modelSelected}
          runningRequest={isRunning}
          submitRequest={submitMessage}
          cancelRequest={stopRequest}
          modelSelectedCallback={setModelSelected}
        />
      </div>
    </div>
  );
};

export default ChatAI;
