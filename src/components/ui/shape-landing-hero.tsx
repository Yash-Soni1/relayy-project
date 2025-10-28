"use client";

import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface ElegantShapeProps {
  className?: string;
  delay?: number;
  width?: number;
  height?: number;
  rotate?: number;
  gradient?: string;
}

function ElegantShape({
  className,
  delay = 0,
  width = 400,
  height = 100,
  rotate = 0,
  gradient = "from-white/[0.08]",
}: ElegantShapeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -150, rotate: rotate - 15 }}
      animate={{ opacity: 1, y: 0, rotate: rotate }}
      transition={{
        duration: 2.4,
        delay,
        ease: [0.23, 0.86, 0.39, 0.96],
        opacity: { duration: 1.2 },
      }}
      className={cn("absolute", className)}
    >
      <motion.div
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        style={{ width, height }}
        className="relative"
      >
        <div
          className={cn(
            "absolute inset-0 rounded-full",
            "bg-gradient-to-r to-transparent",
            gradient,
            "backdrop-blur-[2px] border-2 border-white/[0.15]",
            "shadow-[0_8px_32px_0_rgba(255,255,255,0.1)]",
            "after:absolute after:inset-0 after:rounded-full",
            "after:bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.2),transparent_70%)]"
          )}
        />
      </motion.div>
    </motion.div>
  );
}

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 2, delay: 0.8 + i * 0.2, ease: [0.25, 0.4, 0.25, 1] },
  }),
};

interface HeroGeometricProps {
  badge?: string;
  title1?: string;
  title2?: string;
}

function HeroGeometric({
  title1 = "Real-Time",
  title2 = "Remote Collaboration",
}: HeroGeometricProps) {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#030303]">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/[0.05] via-transparent to-rose-500/[0.05] blur-3xl" />

      <div className="absolute inset-0 overflow-hidden">
        {/* Top-left (soft indigo) */}
        <ElegantShape
          delay={0.3}
          width={580}
          height={140}
          rotate={10}
          gradient="from-indigo-500/[0.15]"
          className="left-[-12%] md:left-[-6%] top-[12%]"
        />

        {/* Bottom-right (rose) */}
        <ElegantShape
          delay={0.5}
          width={520}
          height={130}
          rotate={-14}
          gradient="from-rose-500/[0.15]"
          className="right-[-8%] md:right-[0%] bottom-[10%]"
        />

        {/* Top-right (purple glow) */}
        <ElegantShape
          delay={0.7}
          width={460}
          height={120}
          rotate={-18}
          gradient="from-purple-500/[0.12]"
          className="right-[5%] md:right-[12%] top-[18%]"
        />

        {/* Bottom-left (emerald accent) */}
        <ElegantShape
          delay={0.9}
          width={440}
          height={110}
          rotate={15}
          gradient="from-emerald-500/[0.12]"
          className="left-[6%] bottom-[18%]"
        />

        {/* Center-bottom (sky blue) */}
        <ElegantShape
          delay={1.1}
          width={500}
          height={140}
          rotate={-12}
          gradient="from-sky-500/[0.12]"
          className="left-1/2 -translate-x-1/2 bottom-[-5%]"
        />

        {/* Mid-center faint orange (subtle warmth) */}
        <ElegantShape
          delay={1.3}
          width={380}
          height={100}
          rotate={8}
          gradient="from-orange-500/[0.08]"
          className="left-1/2 -translate-x-1/2 top-[45%]"
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 container mx-auto px-4 md:px-6 text-center max-w-3xl">
        <motion.div custom={1} variants={fadeUpVariants} initial="hidden" animate="visible">
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-bold mb-6 md:mb-8 tracking-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-white/80">
              {title1}
            </span>
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 via-white/90 to-rose-300">
              {title2}
            </span>
          </h1>
        </motion.div>

        <motion.div custom={2} variants={fadeUpVariants} initial="hidden" animate="visible">
          <p className="text-base sm:text-lg md:text-xl text-white/40 mb-8 leading-relaxed font-light tracking-wide max-w-xl mx-auto px-4">
            Crafting exceptional digital experiences through innovative design and cutting-edge technology.
          </p>
        </motion.div>

        <motion.div custom={3} variants={fadeUpVariants} initial="hidden" animate="visible" className="text-center mt-12 flex justify-center gap-6">
          <Link
            href="/auth"
            className="px-12 py-3 bg-purple-500/50 hover:bg-purple-500/30 transition rounded-lg font-base text-lg text-white/90"
          >
            Get Started
          </Link>
        </motion.div>
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-[#030303]/80 pointer-events-none" />
    </div>
  );
}

export { HeroGeometric };
