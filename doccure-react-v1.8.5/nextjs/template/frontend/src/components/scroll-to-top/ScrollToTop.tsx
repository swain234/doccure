"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  className?: string;
};

export default function ScrollProgressCircle({ className = "" }: Props) {
  const pathRef = useRef<SVGPathElement | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;

    const length = path.getTotalLength();

    path.style.strokeDasharray = `${length} ${length}`;
    path.style.strokeDashoffset = `${length}`;

    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const height =
        document.documentElement.scrollHeight - window.innerHeight;

      path.style.strokeDashoffset =
        String(length - (scrollTop * length) / height);

      setActive(scrollTop > 50);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress);
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  return (
    <div
      className={`progress-wrap ${active ? "active-progress" : ""} ${className}`}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <svg viewBox="-1 -1 102 102" className="progress-circle">
        <path
          ref={pathRef}
          d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98"
        />
      </svg>
    </div>
  );
}
