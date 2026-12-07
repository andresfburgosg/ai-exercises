import {
  ChatAIMessageDefaultProps,
  ChatAIMessageDefaultWrapperProps,
  ChatAIMessageErrorProps,
} from "@/types/chat";
import AILogo from "../ui/AILogo";
import { Streamdown } from "streamdown";

const ChatAIMessageDefaultWrapperNode: React.FC<
  ChatAIMessageDefaultWrapperProps
> = ({ role, children }) => {
  return (
    <>
      <h2 className="sr-only">
        {role === "assistant" ? "AI said" : "You said"}
      </h2>
      <div
        className={
          role === "assistant"
            ? "space-y-4 text-[15px]/7 wrap-break-word text-neutral-950 dark:text-neutral-300"
            : "max-w-[85%] rounded-2xl bg-neutral-100 px-4 py-2.5 text-[15px]/6 wrap-break-word whitespace-pre-wrap text-neutral-950 sm:max-w-[75%] dark:bg-neutral-800 dark:text-neutral-50"
        }
      >
        {children}
      </div>
    </>
  );
};

const ChatAIMessageDefaultWrapper: React.FC<
  ChatAIMessageDefaultWrapperProps
> = ({ role, children }) => {
  return (
    <li className={`flex ${role === "user" ? "justify-end" : "gap-3"}`}>
      {role === "assistant" && (
        <AILogo containerClasses="flex size-7 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-950 dark:bg-zinc-800 dark:text-zinc-50" />
      )}
      {role === "assistant" ? (
        <div className="min-w-0 flex-1 pt-0.5">
          <ChatAIMessageDefaultWrapperNode role={role}>
            {children}
          </ChatAIMessageDefaultWrapperNode>
        </div>
      ) : (
        <ChatAIMessageDefaultWrapperNode role={role}>
          {children}
        </ChatAIMessageDefaultWrapperNode>
      )}
    </li>
  );
};

export const ChatAIMessageDefault: React.FC<ChatAIMessageDefaultProps> = ({
  message,
  isStreaming,
}) => {
  return (
    <>
      {message.parts?.map((part, index) => {
        switch (part.type) {
          case "text":
            return (
              <ChatAIMessageDefaultWrapper
                key={`${message.id}-${index}`}
                role={message.role as ChatAIMessageDefaultWrapperProps["role"]}
              >
                <Streamdown>{part.text}</Streamdown>
              </ChatAIMessageDefaultWrapper>
            );
          case "reasoning":
            return (
              <ChatAIMessageDefaultWrapper
                key={`${message.id}-${index}`}
                role={message.role as ChatAIMessageDefaultWrapperProps["role"]}
              >
                {message.parts &&
                isStreaming &&
                index === message.parts.length - 1 ? (
                  <>Reasoning...</>
                ) : (
                  <Streamdown>{"Reasoning finished..."}</Streamdown>
                )}
              </ChatAIMessageDefaultWrapper>
            );
          default:
            return null;
        }
      })}
    </>
  );
};

export const ChatAIMessageError: React.FC<ChatAIMessageErrorProps> = ({
  error,
}) => {
  return (
    <ChatAIMessageDefaultWrapper role="assistant">
      <Streamdown>{error}</Streamdown>
    </ChatAIMessageDefaultWrapper>
  );
};
