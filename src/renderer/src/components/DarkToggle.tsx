import { Switch } from "@/components/ui/switch";
import { useThemeStore } from "@/store/data/ThemeStore";

function DarkToggle() {
  const checked = useThemeStore((state) => state.theme === "dark");

  const handleChange = () => {
    useThemeStore.getState().setTheme(checked ? "light" : "dark");
  };

  return (
    <Switch
      className={`fixed top-3 right-3 z-50`}
      checked={checked}
      onCheckedChange={handleChange}
    />
  );
}
export default DarkToggle;
