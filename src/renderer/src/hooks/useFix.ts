import { useEffect } from "react";

export function useFix() {
  useEffect(() => {
    (async () => {
      try {
        const res = await window.context.patch();
        // console.log(res)
      } catch (err) {
        console.log(err);
      }
    })();
  }, []);

  return {};
}
