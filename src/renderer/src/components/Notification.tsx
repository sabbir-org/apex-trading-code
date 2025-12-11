import { cn } from "@/lib/utils";
import { useNotifyStore } from "@/store/ui/notifyStore";
import style from "./css/toast.module.css";

const Notification = ({ className = "", children }) => {
  const { notifyId } = useNotifyStore();

  return (
    <div className={cn(`fixed right-4 bottom-4 z-10 ${notifyId && style.show_toast}`, className)}>
      {children}
    </div>
  );
};

export default Notification;
