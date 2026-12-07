import { cn } from "@/lib/utils";
import { AILogoProps } from "@/types/ui";

const AILogo: React.FC<AILogoProps> = ({
  containerClasses = "",
  logoClasses = "",
}) => {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex items-center justify-center bg-zinc-100 text-zinc-950 dark:bg-zinc-800 dark:text-zinc-50",
        containerClasses,
      )}
    >
      <svg
        className={cn(logoClasses ?? "size-4")}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
        <path d="M20 2v4" />
        <path d="M22 4h-4" />
        <circle cx="4" cy="20" r="2" />
      </svg>
    </span>
  );
};

export default AILogo;
