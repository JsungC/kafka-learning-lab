import { useEffect, useState } from "react";
import { localJump } from "./navigation";

const labels = [
  "01 · The problem",
  "02 · Try it yourself",
  "03 · Your mission",
  "04 · Reflect & connect",
];

export function ChapterStages({ intro, lab, mission, wrap }: {
  intro: string;
  lab: string;
  mission: string;
  wrap: string;
}) {
  const [active, setActive] = useState(intro);

  useEffect(() => {
    const sections = [intro, lab, mission, wrap]
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);
    let frame = 0;
    const sync = () => {
      const line = Math.min(160, window.innerHeight / 4);
      const current = sections
        .filter((section) => section.getBoundingClientRect().top <= line)
        .at(-1);
      setActive(current?.id ?? intro);
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(sync);
    };
    sync();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [intro, lab, mission, wrap]);

  return (
    <nav className="chapter-stages" aria-label="Chapter contents">
      {[intro, lab, mission, wrap].map((id, index) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={active === id ? "location" : undefined}
          onClick={(event) => {
            localJump(event);
            setActive(id);
          }}
        >
          {labels[index]}
        </a>
      ))}
    </nav>
  );
}
