import { useEffect } from "react";

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · Horizons` : "Horizons — Travel Explorer";
  }, [title]);
}
