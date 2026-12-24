import { useEffect, useState } from "react";
import { getPlace } from "../api/wiki";

export function usePlace(title, width) {
  const [place, setPlace] = useState(null);
  useEffect(() => {
    let alive = true;
    getPlace(title, width).then((p) => alive && setPlace(p)).catch(() => alive && setPlace({ image: null, extract: "" }));
    return () => { alive = false; };
  }, [title, width]);
  return place;
}
