import { cn } from "@/lib/utils";
import clsx from "clsx";
import React from "react";

interface InputProps extends React.ComponentProps<"input"> {
  error?: boolean;
  label?: string;
  require?: boolean;
}

const Input: React.FC<InputProps> = ({ className, label, require, error, ...props }) => {
  return (
    <div className={`flex flex-col gap-y-2 w-full`}>
      {label && (
        <label htmlFor={label}>
          {label}{" "}
          {require && <span className={`font-bold text-blue-600 dark:text-blue-400`}>*</span>}
        </label>
      )}

      <input
        type="text"
        className={cn(
          `h-8 rounded border px-2 outline-none dark:bg-zinc-800/100`,
          clsx({
            "focus:border-red-300 focus:bg-red-50/30 focus:dark:border-red-800": error,
            "focus:border-blue-300 focus:bg-blue-50/30 focus:dark:border-zinc-700 focus:dark:bg-zinc-800/20":
              !error
          }),
          className
        )}
        {...props}
      />
    </div>
  );
};

export default Input;
