import { ChatAIConversationProps } from "@/types/chat";
import { useMemo } from "react";
import { ChatAIMessageDefault, ChatAIMessageError } from "./ChatAIMessage";
import { randomKey, stringToUIMessage } from "@/lib/utils";

const ChatAIConversation: React.FC<ChatAIConversationProps> = ({
  initialPrompt,
  isRunning,
  status,
  messages,
}) => {
  const isStreaming = useMemo(() => {
    return status === "streaming" || status === "submitted";
  }, [status]);

  return (
    <div
      aria-label="Conversation"
      aria-busy={isRunning ? "true" : "false"}
      className="py-8"
    >
      <ol className="flex flex-col gap-8">
        {status === "error" ? (
          <>
            <ChatAIMessageDefault
              key={`default-${randomKey()}`}
              isStreaming={isStreaming}
              message={stringToUIMessage(initialPrompt, "user")}
            />
            <ChatAIMessageError
              key={`error-${randomKey()}`}
              error="Error occurred"
            />
          </>
        ) : (
          messages.map((message) => (
            <ChatAIMessageDefault
              key={message.id}
              message={message}
              isStreaming={isStreaming}
            />
          ))
        )}
      </ol>
    </div>
  );
};

export default ChatAIConversation;

/**
 *
 * TODO: Status of messages
 *
 * Genaral status:
 *  - Ready
 *  - Reasoning
 *  - Error
 *
 * IF error, one only message
 *
 * render messages:
 * - type text
 * - type reasoning
 *
 */
