import { useMiniToastStore } from "@/store";
import { CloudCheck } from "lucide-react";
import style from "./css/toast.module.css";

type Props = {};

const MiniToast = ({}: Props) => {
  // const toastRef = useRef<HTMLDivElement | null>(null);

  const { openToastId, isAnimating, toastContent, status } = useMiniToastStore();

  if (!openToastId && !isAnimating) return null;

  return (
    <div
      // ref={toastRef}
      className={`fixed right-2 bottom-2 z-20 flex min-h-6 items-center gap-x-2 rounded px-4 py-2 ${openToastId && style.show_toast} ${isAnimating && style.hide_toast}`}
      onContextMenu={(e) => e.stopPropagation()}
    >
      {status === "cloud" && <CloudCheck className={`h-4 w-4 text-blue-600 dark:text-sky-400`} />}
      <span className={`text-blue-600 dark:text-sky-400`}>{toastContent}</span>
    </div>
  );
};

export default MiniToast;
