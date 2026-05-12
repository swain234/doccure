import { useEffect, useRef, useState } from "react";

type Props = {
  percent: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
};

const CircleProgress = ({
  percent,
  size = 155,
  strokeWidth = 12,
  color = "#04BD6C",
}: Props) => {
  const circleRef = useRef<SVGCircleElement | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [animate, setAnimate] = useState(false);

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

useEffect(() => {
  if (!wrapperRef.current) return;

  const observer = new IntersectionObserver((entries) => {
    const entry = entries[0];
    if (!entry) return;

    if (entry.isIntersecting) {
      setAnimate(true);
      observer.disconnect();
    }
  }, { threshold: 0.3 });

  observer.observe(wrapperRef.current);

  return () => observer.disconnect();
}, []);

  useEffect(() => {
    if (!circleRef.current) return;

    const offset = animate
      ? circumference - (percent / 100) * circumference
      : circumference;

    circleRef.current.style.strokeDashoffset = offset.toString();
  }, [animate, percent, circumference]);

  return (
    <div className="circle-bar3" ref={wrapperRef}>
      <svg width={size} height={size}>
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#eee"
          strokeWidth={strokeWidth}
        />

        {/* Progress circle */}
        <circle
          ref={circleRef}
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference}
          style={{
            transition: "stroke-dashoffset 1.2s ease",
          }}
        />
      </svg>
    </div>
  );
};

export default CircleProgress;
