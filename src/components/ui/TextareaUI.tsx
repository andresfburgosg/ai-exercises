import { cn } from "@/lib/utils";
import { TextAreaUIProps } from "@/types/ui";
import { useMemo } from "react";

const TextareaUI: React.FC<TextAreaUIProps> = ({
  styleType,
  className,
  ...props
}) => {
  const classNameBase = useMemo(() => {
    switch (styleType) {
      case "no-style":
        return "flex field-sizing-content max-h-52 min-h-13 w-full resize-none overflow-y-auto bg-transparent px-4 pt-3.5 pb-1 text-base text-neutral-950 placeholder:text-neutral-600 focus:outline-hidden dark:text-neutral-50 dark:placeholder:text-neutral-400";
      case "default":
      case "outlined":
        return "relative flex flex-wrap items-center field-sizing-content max-h-52 min-h-13 w-full resize-none overflow-y-auto bg-transparent px-4 pt-3.5 pb-1 border-none text-base text-neutral-950 placeholder:text-neutral-600 focus:outline-hidden dark:text-neutral-50 dark:placeholder:text-neutral-400";
    }
  }, [styleType]);

  return (
    <textarea
      data-slot="textarea"
      className={cn(classNameBase, className)}
      {...props}
    />
  );
};

export default TextareaUI;
