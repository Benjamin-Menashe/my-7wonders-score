import { useEffect } from "react";

export const usePageProtection = (hasUnsavedData: boolean) => {
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (hasUnsavedData) {
        const message = "Are you sure you want to leave? Game data will be lost.";
        e.preventDefault();
        e.returnValue = message;
        return message;
      }
    };
    if (hasUnsavedData) {
      window.addEventListener("beforeunload", handleBeforeUnload);
    }
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [hasUnsavedData]);
};
