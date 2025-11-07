"use client";

import { motion, MotionStyle, Transition } from "framer-motion";
import { cn } from "@/lib/utils";

type BorderBeamProps = {
  size?: number;
  duration?: number;
  delay?: number;
  colorFrom?: string;
  colorTo?: string;
  transition?: Transition;
  className?: string;
  style?: React.CSSProperties;
  reverse?: boolean;
  initialOffset?: number;
  borderWidth?: number;
};

export const BorderBeam = ({
  className,
  size = 50,
  delay = 0,
  duration = 6,
  colorFrom = "#ffaa40",
  colorTo = "#9c40ff",
  transition,
  style,
  reverse = false,
  initialOffset = 0,
  borderWidth = 1,
}: BorderBeamProps) => {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 rounded-[inherit] border-transparent",
        // ✅ Tailwind arbitrary property + webkit fallbacks for mask
        "[mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]",
        "[mask-clip:padding-box,border-box]",
        "[mask-composite:intersect]",
        "[-webkit-mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]",
        "[-webkit-mask-clip:padding-box,border-box]",
        "[-webkit-mask-composite:source-in]"
      )}
      style={
        {
          // ✅ correct border width syntax
          borderWidth: `var(--border-beam-width)`,
          // @ts-ignore CSS var
          "--border-beam-width": `${borderWidth}px`,
        } as React.CSSProperties
      }
    >
      <motion.div
        className={cn(
          "absolute aspect-square",
          "bg-gradient-to-l from-[var(--color-from)] via-[var(--color-to)] to-transparent",
          className
        )}
        style={
          {
            width: size,
            // ✅ motion-path
            offsetPath: `rect(0 auto auto 0 round ${size}px)`,
            "--color-from": colorFrom,
            "--color-to": colorTo,
            ...style,
          } as MotionStyle
        }
        initial={{ offsetDistance: `${initialOffset}%` }}
        animate={{
          offsetDistance: reverse
            ? [`${100 - initialOffset}%`, `${-initialOffset}%`]
            : [`${initialOffset}%`, `${100 + initialOffset}%`],
        }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration,
          delay: -delay,
          ...transition,
        }}
      />
    </div>
  );
};
