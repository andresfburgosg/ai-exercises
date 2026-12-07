"use client";

import { ChatboxAITextboxProps } from "@/types/chat";
import TextareaUI from "@/components/ui/TextareaUI";
import {
  useCallback,
  useRef,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import Dropdown from "@/components/ui/Dropdown";
import ButtonUI from "@/components/ui/ButtonUI";

const ChatAITextbox: React.FC<ChatboxAITextboxProps> = ({
  suffixKey,
  moduleName,
  inputRef,
  textboxValue,
  setTextboxValue,
  modelList,
  modelSelected,
  modelSelectedCallback,
  runningRequest,
  submitRequest,
  cancelRequest,
}) => {
  const chatButtonRef = useRef(null);

  const onTextareaKeyDown = useCallback(
    (event: KeyboardEvent<HTMLTextAreaElement>) => {
      if (
        event.key !== "Enter" ||
        event.shiftKey ||
        event.nativeEvent.isComposing
      )
        return;
      event.preventDefault();
      if (!runningRequest) event.currentTarget.form?.requestSubmit();
    },
    [runningRequest],
  );

  const buttonHandlerAction = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      event.preventDefault();
      if (!runningRequest && textboxValue.trim() !== "") {
        event.currentTarget.form?.requestSubmit();
      } else if (runningRequest) {
        cancelRequest();
      }
    },
    [cancelRequest, runningRequest, textboxValue],
  );

  return (
    <div className="mx-auto max-w-2xl">
      <form
        id={`chatbx-${suffixKey}`}
        onSubmit={submitRequest}
        className="@container rounded-2xl bg-white shadow-xs ring-1 ring-neutral-950/10 transition-shadow duration-150 focus-within:shadow-md focus-within:ring-neutral-950/20 motion-reduce:transition-none dark:bg-neutral-900 dark:ring-neutral-800 dark:focus-within:ring-neutral-700"
      >
        <label htmlFor={`chatbx-textarea-${suffixKey}`} className="sr-only">
          Message {moduleName ?? "with AI"}
        </label>
        <TextareaUI
          ref={inputRef}
          id={`chatbx-textarea-${suffixKey}`}
          styleType="no-style"
          value={textboxValue}
          onChange={(event) => setTextboxValue(event.target.value)}
          onKeyDown={onTextareaKeyDown}
          name="prompt"
          placeholder={`Ask something to ${moduleName ?? "AI"}`}
        />
        <div className="flex items-center gap-2 px-2.5 pt-1 pb-2.5">
          <Dropdown
            suffixKey={suffixKey}
            list={modelList}
            selected={modelSelected}
            selectCallback={modelSelectedCallback}
          />
          <p
            id={`chatbx-hint-${suffixKey}`}
            hidden={runningRequest}
            className="ml-auto truncate text-xs text-neutral-600 @max-lg:sr-only dark:text-neutral-400"
          >
            <kbd className="rounded-sm border border-neutral-200 bg-white px-1 font-mono text-[11px] font-medium text-neutral-600 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-400">
              Enter
            </kbd>{" "}
            to send ·{" "}
            <kbd className="rounded-sm border border-neutral-200 bg-white px-1 font-mono text-[11px] font-medium text-neutral-600 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-400">
              Shift
            </kbd>{" "}
            +{" "}
            <kbd className="rounded-sm border border-neutral-200 bg-white px-1 font-mono text-[11px] font-medium text-neutral-600 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-400">
              Enter
            </kbd>{" "}
            for a new line
          </p>
          <p
            id={`chatbx-running-msg-${suffixKey}`}
            hidden={!runningRequest}
            className="ml-auto flex items-center gap-1.5 text-xs whitespace-nowrap text-neutral-600 dark:text-neutral-400"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="size-3.5 shrink-0 animate-spin motion-reduce:animate-none"
            >
              <circle
                cx="12"
                cy="12"
                r="9.5"
                strokeWidth="3"
                className="stroke-neutral-200 dark:stroke-neutral-800"
              />
              <circle
                cx="12"
                cy="12"
                r="9.5"
                strokeWidth="3"
                strokeLinecap="round"
                pathLength="100"
                strokeDasharray="25 75"
                className="stroke-zinc-950 dark:stroke-zinc-50"
              />
            </svg>
            Replying…
          </p>
          <ButtonUI
            ref={chatButtonRef}
            type="button"
            className=" @max-lg:ml-auto"
            aria-label={runningRequest ? "Send question" : "Stop reply"}
            disabled={!runningRequest && !textboxValue.trim()}
            onClick={buttonHandlerAction}
            size="lg"
            iconButton={true}
          >
            {!runningRequest ? (
              <svg
                className="size-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m5 12 7-7 7 7" />
                <path d="M12 19V5" />
              </svg>
            ) : (
              <span
                aria-hidden="true"
                className="size-3 rounded-xs bg-current"
              ></span>
            )}
          </ButtonUI>
        </div>
      </form>
    </div>
  );
};

export default ChatAITextbox;
