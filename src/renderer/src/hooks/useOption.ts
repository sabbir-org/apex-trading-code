import { useState } from "react";

export function useOption() {
  const [showOptionId, setShowOptionId] = useState(null);
  const [isClosing, setIsClosing] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const showOption = (id) => {
    setShowOptionId(id);
  };

  const hideOption = () => {
    setIsClosing(true);
    setTimeout(() => {
      setShowOptionId(null);
      setIsClosing(false);
    }, 200);
  };

  return { showOption, hideOption, isClosing, position, showOptionId };
}
