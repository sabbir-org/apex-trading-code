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
    <div className={`flex w-full flex-col gap-y-2`}>
      {label && (
        <label htmlFor={label}>
          {label}{" "}
          {require && <span className={`font-bold text-blue-600 dark:text-blue-400`}>*</span>}
        </label>
      )}

      <input
        type="text"
        className={cn(
          `h-8 rounded border px-2 outline-none dark:bg-zinc-800`,
          clsx({
            "focus:border-red-300 focus:bg-red-50/30 focus:dark:border-red-800 dark:focus:bg-red-700/10":
              error,
            "focus:border-blue-300 focus:bg-blue-50/30 focus:dark:border-zinc-500 focus:dark:bg-zinc-700/30":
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
