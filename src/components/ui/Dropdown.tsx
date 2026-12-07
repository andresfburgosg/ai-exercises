import { DropdownProps, DropdownOptions } from "@/types/ui";
import { useCallback, useMemo, useRef, useState } from "react";

const Dropdown: React.FC<DropdownProps> = ({
  suffixKey,
  list,
  selected,
  selectCallback,
}) => {
  const dropdownWrapRef = useRef(null);
  const dropdownButtonRef = useRef<HTMLButtonElement>(null);
  const dropdownListRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [optSel, setOptSel] = useState<string>(selected ?? "");

  const optSelText = useMemo(() => {
    return (
      list.find((opt: DropdownOptions) => opt.value === optSel)?.text ??
      "-Select-"
    );
  }, [list, optSel]);

  const close = useCallback(() => {
    setIsOpen(false);
    dropdownButtonRef.current?.focus();
  }, []);

  const handleSelection = useCallback(
    (value: string) => {
      setOptSel(value);
      selectCallback(value);
      close();
    },
    [close, selectCallback],
  );

  const onButtonKey = useCallback(
    (event: React.KeyboardEvent<HTMLButtonElement>) => {
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      event.preventDefault();
      setIsOpen(true);
    },
    [],
  );

  const onListPointer = useCallback(
    (event: React.PointerEvent<HTMLUListElement>) => {
      if (!(event.target instanceof Element)) return;
      const option = event.target.closest<HTMLElement>("[role=option]");
      if (
        option &&
        option.getAttribute("aria-disabled") !== "true" &&
        option !== document.activeElement
      )
        option.focus();
    },
    [],
  );

  return (
    <div
      ref={dropdownWrapRef}
      id={`dd-wrapper-${suffixKey}`}
      className="relative"
    >
      <button
        id={`dd-btn-${suffixKey}`}
        ref={dropdownButtonRef}
        type="button"
        onClick={() => (isOpen ? close() : setIsOpen(true))}
        onKeyDown={onButtonKey}
        aria-haspopup="listbox"
        aria-expanded={isOpen ? "true" : "false"}
        aria-controls={`dd-list-${suffixKey}`}
        className="flex h-9 w-full cursor-pointer items-center gap-2 rounded-lg bg-neutral-100 pr-2.5 pl-3 text-left text-sm text-neutral-950 outline-1 -outline-offset-1 outline-neutral-200 transition-colors duration-150 hover:outline-neutral-300 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-zinc-950 aria-expanded:outline-2 aria-expanded:-outline-offset-2 aria-expanded:outline-zinc-950 motion-reduce:transition-none dark:bg-neutral-900 dark:text-neutral-50 dark:outline-neutral-700 dark:hover:outline-neutral-600 dark:focus-visible:outline-zinc-50 dark:aria-expanded:outline-zinc-50"
      >
        <span id="dd-role-value" className="min-w-0 grow truncate">
          {optSelText}
        </span>
        <svg
          className="size-4 shrink-0 text-neutral-600 dark:text-neutral-400"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {isOpen ? <path d="m7 15 5 5 5-5" /> : <path d="m7 9 5-5 5 5" />}
        </svg>
      </button>
      <ul
        ref={dropdownListRef}
        id={`dd-list-${suffixKey}`}
        role="listbox"
        data-open={isOpen ? "" : undefined}
        onPointerMove={onListPointer}
        className="absolute top-full left-0 z-30 mt-1.5 hidden w-72 origin-top rounded-xl bg-white p-1 shadow-lg ring-1 ring-neutral-950/10 not-data-open:scale-95 not-data-open:opacity-0 data-open:block data-[align=end]:right-0 data-[align=end]:left-auto data-[side=top]:top-auto data-[side=top]:bottom-full data-[side=top]:mt-0 data-[side=top]:mb-1.5 data-[side=top]:origin-bottom motion-safe:transition-[opacity,scale,display] motion-safe:transition-discrete motion-safe:duration-150 motion-safe:ease-out max-sm:right-0 max-sm:w-auto dark:bg-neutral-900 dark:ring-neutral-800 motion-safe:starting:scale-95 motion-safe:starting:opacity-0"
      >
        {list.map((option: DropdownOptions) => (
          <li
            key={option.value}
            role="option"
            aria-selected={option.value === selected ? "true" : "false"}
            aria-disabled={option?.disabled === true ? "true" : undefined}
            tabIndex={-1}
            onClick={() => !option.disabled && handleSelection(option.value)}
            data-role={option?.disabled === true ? undefined : option.value}
            className="group flex w-full cursor-pointer items-center gap-2.5 rounded-md px-2 py-2 text-left text-sm text-neutral-950 transition-colors duration-150 select-none hover:bg-neutral-100 focus:bg-neutral-100 focus:outline-hidden aria-disabled:cursor-not-allowed aria-disabled:opacity-50 aria-disabled:hover:bg-transparent motion-reduce:transition-none dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-neutral-50 dark:focus:bg-neutral-800 dark:focus:text-neutral-50 dark:aria-disabled:hover:bg-transparent"
          >
            <span className="min-w-0 flex-1">
              <span className="block font-medium">{option.text}</span>
              {option?.desc ? (
                <span className="block truncate text-[13px] text-neutral-600 dark:text-neutral-400">
                  {option.desc}
                </span>
              ) : (
                <></>
              )}
            </span>
            <svg
              className="invisible size-4 shrink-0 text-zinc-950 group-aria-selected:visible dark:text-zinc-50"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Dropdown;
