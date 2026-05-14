import { useEffect, useRef, useState } from "react";

export function useReveal() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add("in"); obs.unobserve(el); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return ref;
}

export function useCountUp(target: number, suffix = "") {
  const [value, setValue] = useState("0");
  const ref = useRef<HTMLDivElement>(null);
  const triggered = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !triggered.current) {
          triggered.current = true;
          const displayTo = target >= 10000 ? 10 : target;
          const duration = 1800;
          const fps = 60;
          const inc = displayTo / (duration / (1000 / fps));
          let cur = 0;
          const timer = setInterval(() => {
            cur = Math.min(cur + inc, displayTo);
            const display = target >= 10000
              ? Math.floor(cur).toLocaleString("pt-BR") + "mil" + suffix
              : Math.floor(cur).toLocaleString("pt-BR") + suffix;
            setValue(display);
            if (cur >= displayTo) clearInterval(timer);
          }, 1000 / fps);
          obs.unobserve(el);
        }
      },
      { threshold: 0.5 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target, suffix]);

  return { ref, value };
}
