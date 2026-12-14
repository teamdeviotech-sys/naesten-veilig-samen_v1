import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import type { ReactNode } from "react";

import { Reveal } from "@/components/site/Reveal";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/lib/use-reduced-motion";

type StatementProps = {
  image: string;
  alt: string;
  width: number;
  height: number;
  eyebrow?: string;
  children: ReactNode;
  /** Side of the photo the statement sits on; pick the calm side of the picture. */
  align?: "left" | "right";
  /** Where the photo's subject sits, so narrow screens crop towards it. */
  focus?: "left" | "center" | "right";
};

const focusClass = { left: "object-left", center: "object-center", right: "object-right" };

/** Full-width photograph carrying one large serif statement. The photo drifts slightly on scroll. */
export function Statement({ image, alt, width, height, eyebrow, children, align = "left", focus = "center" }: StatementProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-forest text-ivory">
      <motion.img
        src={image}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        style={reduce ? {} : { y }}
        className={cn("absolute inset-x-0 -top-[8%] -z-20 h-[116%] w-full object-cover", focusClass[focus])}
      />
      {/* Scrim for legibility only: darkens the lower part where the words sit. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-forest/85 via-forest/25 to-transparent" />
      <div
        className={cn(
          "container-site flex min-h-[34rem] items-end py-14 sm:min-h-[40rem] lg:min-h-[min(86vh,54rem)] lg:py-24",
          align === "right" && "lg:justify-end",
        )}
      >
        <Reveal className={cn("max-w-4xl", align === "right" && "lg:text-right")}>
          {eyebrow ? <p className="eyebrow mb-5 text-gold">{eyebrow}</p> : null}
          <p className="statement">{children}</p>
        </Reveal>
      </div>
    </section>
  );
}
