"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Github,
  Linkedin,
  Terminal,
} from "lucide-react";

export default function HomeFace() {
  return (
    <section className="relative flex h-full w-full flex-col justify-between overflow-hidden p-8">

      {/* Background grid */}
      <div
        className="
          pointer-events-none
          absolute
          inset-0
          opacity-[0.08]
          [background-image:linear-gradient(to_right,#6366f1_1px,transparent_1px),linear-gradient(to_bottom,#6366f1_1px,transparent_1px)]
          [background-size:32px_32px]
        "
      />

      {/* Glow */}
      <div
        className="
          pointer-events-none
          absolute
          -right-24
          -top-24
          h-64
          w-64
          rounded-full
          bg-indigo-600/20
          blur-[100px]
        "
      />

      {/* Top */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 flex items-center justify-between"
      >
        <div className="flex items-center gap-2">
          <Terminal size={16} className="text-indigo-400" />

          <span className="font-mono text-xs tracking-[0.2em] text-white/50">
            REDA.DEV
          </span>
        </div>

        <span className="font-mono text-[10px] tracking-widest text-white/30">
          01 / 06
        </span>
      </motion.div>

      {/* Main content */}
      <div className="relative z-10">

        <motion.p
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="
            mb-3
            font-mono
            text-xs
            uppercase
            tracking-[0.3em]
            text-indigo-400
          "
        >
          Full Stack Developer
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="
            text-4xl
            font-bold
            leading-[0.95]
            tracking-tight
            text-white
          "
        >
          Reda
          <br />
          <span className="text-white/40">
            Alilouch
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="
            mt-5
            max-w-[260px]
            text-sm
            leading-relaxed
            text-white/50
          "
        >
          I build modern, scalable and maintainable
          web applications with a focus on clean
          architecture and great user experiences.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mt-6 flex items-center gap-3"
        >
          <button
            type="button"
            className="
              group
              flex
              items-center
              gap-2
              rounded-full
              bg-indigo-500
              px-4
              py-2.5
              text-xs
              font-medium
              text-white
              transition-all
              duration-300
              hover:bg-indigo-400
              hover:shadow-[0_0_30px_rgba(99,102,241,0.35)]
            "
          >
            View Projects

            <ArrowRight
              size={14}
              className="
                transition-transform
                duration-300
                group-hover:translate-x-1
              "
            />
          </button>
        </motion.div>
      </div>

      {/* Bottom */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="
          relative
          z-10
          flex
          items-end
          justify-between
        "
      >
        {/* Technologies */}
        <div className="flex flex-wrap gap-x-3 gap-y-1">
          {[
            "Next.js",
            "React",
            "Spring Boot",
            "Docker",
          ].map((technology) => (
            <span
              key={technology}
              className="
                font-mono
                text-[9px]
                text-white/30
              "
            >
              {technology}
            </span>
          ))}
        </div>

        {/* Social */}
        <div className="flex items-center gap-2">
          <a
            href="#"
            aria-label="GitHub"
            className="
              flex
              h-8
              w-8
              items-center
              justify-center
              rounded-full
              border
              border-white/10
              text-white/40
              transition
              hover:border-indigo-400/40
              hover:text-white
            "
          >
            <Github size={14} />
          </a>

          <a
            href="#"
            aria-label="LinkedIn"
            className="
              flex
              h-8
              w-8
              items-center
              justify-center
              rounded-full
              border
              border-white/10
              text-white/40
              transition
              hover:border-indigo-400/40
              hover:text-white
            "
          >
            <Linkedin size={14} />
          </a>
        </div>
      </motion.div>
    </section>
  );
}