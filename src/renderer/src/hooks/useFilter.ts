import { useEffect, useState } from "react";

export const useFilter = () => {
  const [query, setQuery] = useState("");
  const [reset, setReset] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      /**
       * so that when modal/sheet is open it should not
       * trigger filter
       */
      if (document.querySelector("[data-state='open']")) return;

      if (reset) {
        setQuery("");
        setReset(false);
      }
      if (e.key.length === 1) {
        setQuery((prev) => prev + e.key.toLowerCase());
      } else if (e.key === "Backspace") {
        setQuery((prev) => prev.slice(0, -1));
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [reset]);

  useEffect(() => {
    if (reset) return;
    const timer = setTimeout(() => setReset(true), 1000);

    return () => clearTimeout(timer);
  }, [reset, query]);
  return { query, setQuery };
};

// option: 1

// useEffect(() => {
//   if (!globalFilter) return;
//   const t = setTimeout(() => {
//     const diff2 = Date.now() - lastTyped;
//     if (diff2 > 700) setGlobalFilter("");
//   }, 700);
//   return () => clearTimeout(t);
// }, [globalFilter, lastTyped]);
