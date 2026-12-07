import { ChatAIStartSuggestionsProps } from "@/types/chat";
import AILogo from "../ui/AILogo";
import ButtonSuggestion from "../ui/ButtonSuggestion";
import IconSvg from "../ui/iconSvg";

const ChatAIStartSuggestions: React.FC<ChatAIStartSuggestionsProps> = ({
  suffixKey,
  suggestions,
  sendSuggestion,
}) => {
  return (
    <section
      aria-labelledby={`chat-suggestions-${suffixKey}`}
      className="flex flex-1 flex-col justify-center py-8"
    >
      <AILogo
        containerClasses="mx-auto size-10 rounded-xl"
        logoClasses="size-5"
      />
      <h1 className="mt-4 text-center text-2xl font-semibold tracking-tight text-balance text-neutral-950 sm:text-3xl dark:text-neutral-50">
        How can I help, buddy?
      </h1>
      <p className="mt-2 text-center text-[15px] text-pretty text-neutral-600 dark:text-neutral-400">
        Ask anything about your travel, or start from one of these.
      </p>
      <ul
        aria-label="Suggested prompts"
        className="mt-8 grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3"
      >
        {suggestions.map(
          ({ key, title, description, suggestion, iconName }) => (
            <li key={key}>
              <ButtonSuggestion
                title={title}
                description={description}
                suggestion={suggestion}
                sendSuggestion={sendSuggestion}
                icon={<IconSvg iconName={iconName} />}
              />
            </li>
          ),
        )}
      </ul>
    </section>
  );
};

export default ChatAIStartSuggestions;
