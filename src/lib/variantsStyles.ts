import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  [
    "items-center",
    "inline-flex",
    "flex-row",
    "justify-center",
    "font-medium",
    "tracking-[.007em]",
    "leading-[1.5rem]",
    "max-w-full",
    "rounded-md",
    "outline-none",
    "overflow-hidden",
    "relative",
    "no-underline",
    "indent-[.007em]",
    "normal-case",
    "select-none",
    "align-middle",
    "transition-all",
    "duration-[0.28s]",
    "ease-in-out",
  ],
  {
    variants: {
      variant: {
        default:
          "bg-zinc-950 text-white hover:bg-zinc-800 focus-visible:outline-zinc-950 disabled:opacity-50 disabled:hover:bg-zinc-950 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200 dark:focus-visible:outline-zinc-50 dark:disabled:hover:bg-zinc-50",
        primary:
          "bg-teal-700 text-white hover:bg-teal-800 focus-visible:outline-teal-700 disabled:opacity-50 disabled:hover:bg-teal-700 dark:bg-teal-400 dark:text-teal-950 dark:hover:bg-teal-500 dark:focus-visible:outline-teal-400 dark:disabled:hover:bg-teal-400",
        secondary:
          "bg-teal-100 text-teal-700 hover:bg-teal-200 focus-visible:outline-teal-100 disabled:opacity-50 disabled:hover:bg-teal-100 dark:bg-teal-900 dark:text-teal-400 dark:hover:bg-teal-950 dark:focus-visible:outline-teal-900 dark:disabled:hover:bg-teal-900",
      },
      size: {
        xs: "text-xs min-w-[3.125rem] py-0 px-[0.75rem]",
        sm: "text-sm min-w-[4rem] py-0 px-[1rem]",
        md: "text-md min-w-[4.875rem] py-0 px-[1.25rem]",
        lg: "text-lg min-w-[5.75rem] py-0 px-[1.5rem]",
        xl: "text-xl min-w-[6.625rem] py-0 px-[1.75rem]",
      },
      iconButton: {
        true: "rounded-full min-w-0 p-0",
        false: "",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
      iconButton: false,
    },
  },
);
