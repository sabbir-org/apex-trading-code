import { useOptionStore } from "@/store/ui/optionStore";
import { useEffect, useRef } from "react";
import style from "./css/menu.module.css";

type Props = {
  state: any;
  options: string[];
  setState?: any;
  setValue?: any;
};

function Option({ state, options, setState = null, setValue = null }: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);

  const { showOption, showOptionId, isClosing, hideOption } = useOptionStore();

  const handleOptionClick = (option: any) => {
    if (setValue) setValue("key", option); // for react hook form
    if (setState) setState(option); // for usestate
    hideOption();
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        !ref.current?.contains(event.target as Node) &&
        !trigger.current?.contains(event.target as Node)
      ) {
        hideOption();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [hideOption]);

  return (
    <>
      <button
        ref={trigger}
        onClick={() => showOption("show")}
        className={`font-medium text-blue-600 underline dark:text-blue-400`}
      >
        {options[state]}
      </button>
      {showOptionId && (
        <div
          ref={ref}
          className={`absolute bottom-0 left-0 z-10 mt-2 flex max-h-[200px] w-[200px] flex-col overflow-y-auto rounded border bg-white p-1.5 shadow-md shadow-gray-200 dark:bg-zinc-800 dark:shadow-none ${showOptionId && style.show} ${isClosing && style.hide}`}
        >
          {options.map((option, idx) => (
            <span
              key={option}
              className={`w-full rounded px-2 py-1.5 hover:bg-gray-100 hover:dark:bg-zinc-700/50`}
              onClick={() => handleOptionClick(idx)}
            >
              {option}
            </span>
          ))}
        </div>
      )}
    </>
  );
}

export default Option;
