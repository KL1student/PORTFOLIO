"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowDownToLine, ArrowUpRight } from "lucide-react";

export function Hero() {
  const reduceMotion = useReducedMotion();
  const reveal = reduceMotion
    ? { initial: false as const }
    : { initial: { opacity: 0, y: 18 } };

  return (
    <>
      <section
        aria-labelledby="hero-title"
        className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden pb-10 pt-24 sm:pb-14 sm:pt-28 md:min-h-[82svh]"
      >
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="hero-orbit absolute -right-32 top-20 h-80 w-80 rounded-full border border-[var(--border)] sm:right-[8%] sm:top-24 sm:h-[28rem] sm:w-[28rem]" />
          <div className="absolute right-8 top-36 h-48 w-48 rounded-full bg-[var(--accent)] opacity-[0.06] blur-3xl sm:right-[16%] sm:top-40 sm:h-72 sm:w-72" />
        </div>

        <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 md:gap-12 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="order-1 flex flex-col items-start lg:col-span-7">
            <motion.h1
              id="hero-title"
              {...reveal}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : 0.16 }}
              className="max-w-full whitespace-nowrap text-[clamp(2.4rem,9vw,5.25rem)] leading-none tracking-[-0.055em] text-[var(--foreground)] lg:text-[clamp(3.25rem,5.4vw,5.25rem)]"
            >
              Shivanandh <span className="text-[var(--accent)]">V.</span>
            </motion.h1>
            <motion.p
              {...reveal}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : 0.08 }}
              className="mt-3 text-sm font-medium text-[var(--accent)] sm:text-base"
            >
              Software Developer <span aria-hidden="true">·</span> AI/ML <span aria-hidden="true">·</span> Full Stack
            </motion.p>
            <motion.p
              {...reveal}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : 0.24 }}
              className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--foreground-secondary)] sm:text-lg"
            >
              I build AI-powered applications, backend systems, and practical software with Python, React, and Node.js.
            </motion.p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <motion.a
                {...reveal}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : 0.4 }}
                href="#intro"
                className="inline-flex min-h-11 items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--foreground-muted)] transition-colors hover:text-[var(--accent)]"
              >
                More about me
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-active)] text-[var(--accent)]">
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </motion.a>
              <motion.a
                {...reveal}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : 0.48 }}
                href="/Shivanandh_V_Resume_Portfolio%20(3)%20(1).pdf"
                download="Shivanandh_V_Resume.pdf"
                className="inline-flex min-h-11 items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)] transition-colors hover:text-[var(--foreground)]"
              >
                Download resume
                <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
              </motion.a>
            </div>
          </div>

          <motion.div
            {...reveal}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : 0.2 }}
            className="order-2 mx-auto w-full max-w-[17rem] sm:max-w-[21rem] lg:col-span-5 lg:max-w-sm"
          >
            <div
              className="portrait-stage relative aspect-[4/5] overflow-hidden rounded-[1.4rem] border border-[var(--border-active)] p-4 sm:rounded-[1.8rem] sm:p-5"
            >
              <Image
                src="/shivanandh-portrait.jpg"
                alt="Portrait of Shivanandh V"
                fill
                priority
                sizes="(max-width: 640px) 17rem, (max-width: 1024px) 21rem, 24rem"
                className="object-cover object-[center_35%]"
              />
              <div className="absolute inset-3 rounded-[1rem] border border-[var(--border-active)]/70 sm:inset-4 sm:rounded-[1.3rem]" aria-hidden="true" />
            </div>
          </motion.div>
        </div>
      </section>

      <section
        id="intro"
        aria-labelledby="intro-title"
        className="intro-section relative flex scroll-mt-24 items-center overflow-hidden py-14 sm:py-20"
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="intro-layout relative grid gap-8 border-y border-[var(--border)] py-8 sm:py-10 lg:grid-cols-[0.7fr_2fr] lg:gap-16 lg:py-12">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, scale: 0.82, x: -18 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: reduceMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="intro-index relative flex items-center gap-4 lg:flex-col lg:items-start lg:justify-between"
              aria-hidden="true"
            >
              <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[var(--accent)]">01 / ABOUT</span>
              <span className="font-serif text-7xl leading-none tracking-[-0.08em] text-[var(--accent)]/25 sm:text-8xl lg:text-9xl">01</span>
            </motion.div>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 34, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-3xl self-center"
            >
              <h2 id="intro-title" className="max-w-2xl text-3xl leading-tight tracking-[-0.035em] text-[var(--foreground)] sm:text-4xl md:text-5xl">
                I turn practical problems into useful software.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--foreground-secondary)] sm:text-lg">
                I’m Shivanandh, an AI/ML engineer and full-stack developer. My work spans machine learning, computer vision, and web applications—from oil-spill detection in satellite imagery to a multilingual mental health support project.
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--foreground-secondary)] sm:text-lg">
                I enjoy working across the whole process: understanding the problem, building the model or application, and shaping an interface that makes the result clear and usable.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="#projects"
                  className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-foreground)] transition-transform hover:-translate-y-0.5"
                >
                  View projects
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/#contact"
                  className="inline-flex min-h-11 items-center rounded-full border border-[var(--border-active)] bg-[var(--surface)]/70 px-5 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  Get in touch
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
