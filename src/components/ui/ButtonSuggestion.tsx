import { ButtonSuggestionProps } from "@/types/ui";

const ButtonSuggestion: React.FC<ButtonSuggestionProps> = ({
  title,
  description,
  suggestion,
  icon,
  sendSuggestion,
}) => {
  return (
    <button
      type="button"
      data-suggestion={suggestion}
      className="flex h-full w-full cursor-pointer items-start gap-3 rounded-xl p-3 text-left ring-1 ring-neutral-950/10 transition-colors duration-150 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 motion-reduce:transition-none dark:ring-neutral-800 dark:hover:bg-neutral-800 dark:focus-visible:outline-zinc-50"
      onClick={() => sendSuggestion(suggestion)}
    >
      {icon}
      <span className="min-w-0">
        <span className="block text-sm font-medium text-neutral-950 dark:text-neutral-50">
          {title}
        </span>
        <span className="mt-0.5 block text-[13px] text-neutral-600 dark:text-neutral-400">
          {description}
        </span>
      </span>
    </button>
  );
};

export default ButtonSuggestion;
