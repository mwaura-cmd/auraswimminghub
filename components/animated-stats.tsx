"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { BookOpen, Users, Award, Star } from "lucide-react";

const STATS = [
  { icon: BookOpen, value: 500, suffix: "+", label: "Lessons Delivered", color: "text-teal-300" },
  { icon: Users, value: 6, suffix: "", label: "Age Groups Taught", color: "text-cyan-300" },
  { icon: Award, value: 3, suffix: "", label: "Certified Instructors", color: "text-amber-300" },
  { icon: Star, value: 4.9, suffix: "★", label: "Average Rating", color: "text-amber-400", isFloat: true },
];

function AnimatedNumber({ value, suffix, isFloat }: { value: number; suffix: string; isFloat?: boolean }) {
  const motionVal = useMotionValue(0);
  const spring = useSpring(motionVal, { stiffness: 60, damping: 20 });
  const [display, setDisplay] = useState("0");
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  useEffect(() => {
    if (isInView) motionVal.set(value);
  }, [isInView, motionVal, value]);

  useEffect(() => {
    const unsubscribe = spring.on("change", (v) => {
      setDisplay(isFloat ? v.toFixed(1) : Math.floor(v).toString());
    });
    return unsubscribe;
  }, [spring, isFloat]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}{suffix}
    </span>
  );
}

export function AnimatedStats() {
  return (
    <section className="section-shell mt-20">
      <div className="rounded-3xl border border-teal-500/25 bg-gradient-to-r from-teal-900/20 to-cyan-800/10 p-8">
        <div className="grid gap-4 md:grid-cols-4">
          {STATS.map((stat, i) => (
            <motion.article
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.04 }}
              className="teal-ring group rounded-xl bg-black/45 p-5 text-center transition-all duration-300 hover:shadow-[0_0_32px_rgba(20,184,166,0.4)]"
            >
              <stat.icon className={`mx-auto mb-3 h-6 w-6 ${stat.color} transition-transform duration-300 group-hover:scale-110`} />
              <p className={`text-3xl font-bold ${stat.color}`}>
                <AnimatedNumber value={stat.value} suffix={stat.suffix} isFloat={stat.isFloat} />
              </p>
              <p className="mt-1 text-sm font-medium text-teal-100/80">{stat.label}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
