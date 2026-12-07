import { ChatAIHeaderProps } from "@/types/chat";
import AILogo from "../ui/AILogo";

const ChatHeader: React.FC<ChatAIHeaderProps> = ({ icon, title }) => {
  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b border-neutral-200 px-4 sm:px-6 dark:border-neutral-800">
      {icon ?? (
        <AILogo
          containerClasses="size-7 shrink-0 rounded-full"
          logoClasses="size-4"
        />
      )}
      <h1 className="min-w-0 truncate text-base font-semibold text-neutral-950 dark:text-neutral-50">
        {title}
      </h1>
    </header>
  );
};

export default ChatHeader;
