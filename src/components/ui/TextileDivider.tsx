import React from "react";

interface TextileDividerProps {
  variant?: "light" | "warm" | "dark";
}

/**
 * Traditional Chiapas woven geometric diamond motif (inspirado en los bordados
 * y telares de cintura de la Meseta Comiteca y los Altos de Chiapas).
 */
export function TextileDivider({ variant = "light" }: TextileDividerProps) {
  const bgClass =
    variant === "dark"
      ? "bg-[#241C14]"
      : variant === "warm"
        ? "bg-[#F4ECDC]"
        : "bg-[#FCF8EE]";

  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden py-3 ${bgClass}`}
    >
      <svg
        className="mx-auto h-5 w-full max-w-6xl opacity-85"
        viewBox="0 0 1200 24"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern
            id={`chiapas-rombo-${variant}`}
            x="0"
            y="0"
            width="48"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <line
              x1="0"
              y1="2"
              x2="48"
              y2="2"
              stroke="#939947"
              strokeWidth="1.5"
              strokeOpacity="0.45"
            />
            <line
              x1="0"
              y1="22"
              x2="48"
              y2="22"
              stroke="#939947"
              strokeWidth="1.5"
              strokeOpacity="0.45"
            />
            <polygon points="24,4 34,12 24,20 14,12" fill="#E95543" />
            <polygon points="24,8 29,12 24,16 19,12" fill="#FFE04A" />
            <polygon points="0,12 6,7 12,12 6,17" fill="#939947" />
            <polygon points="36,12 42,7 48,12 42,17" fill="#939947" />
            <circle cx="6" cy="12" r="1.6" fill="#FFF994" />
            <circle cx="42" cy="12" r="1.6" fill="#FFF994" />
          </pattern>
        </defs>
        <rect
          width="1200"
          height="24"
          fill={`url(#chiapas-rombo-${variant})`}
        />
      </svg>
    </div>
  );
}
