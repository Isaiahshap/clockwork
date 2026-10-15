'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import type { ReactNode } from 'react';

type PageHeroProps = {
  title: string;
  imageSrc?: string;
  imageAlt?: string;
  objectPosition?: string;
  subtitle?: string;
  kicker?: string;
  children?: ReactNode;
};

export default function PageHero({
  title,
  imageSrc,
  imageAlt = '',
  objectPosition = 'center',
  subtitle,
  kicker = 'CLOCKWORK BJJ',
  children,
}: PageHeroProps) {
  return (
    <section
      className="relative isolate w-full overflow-hidden"
      style={{ marginTop: 'var(--navbar-height)' }}
    >
      <div className="relative flex min-h-[46vh] items-end justify-center px-4 pb-10 pt-16 sm:px-6 sm:pb-12 md:min-h-[54vh] md:pb-16 lg:px-8">
        {imageSrc ? (
          <motion.div
            className="absolute inset-0 -z-10"
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
              style={{ objectPosition }}
            />
          </motion.div>
        ) : (
          <div className="absolute inset-0 -z-10 bg-[#090909]" />
        )}

        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/50 via-black/35 to-black" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.28)_55%,rgba(0,0,0,0.72)_100%)]" />
        {!imageSrc && (
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.07),transparent_55%)]" />
        )}
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.14] mix-blend-overlay"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />

        <div className="relative z-10 w-full max-w-5xl text-center">
          <motion.p
            className="font-montserrat mb-3 text-[10px] font-medium uppercase tracking-[0.38em] text-white/55 md:text-xs"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            {kicker}
          </motion.p>
          <motion.h1
            className="font-bebas text-[clamp(2.75rem,8vw,6.5rem)] leading-[0.9] tracking-wider text-white"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16 }}
          >
            {title}
          </motion.h1>
          <motion.div
            className="mx-auto mt-5 h-px w-14 origin-center bg-white/70"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.38 }}
          />
          {subtitle && (
            <motion.p
              className="font-montserrat mx-auto mt-5 max-w-2xl text-base text-white/75 md:text-lg"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.44 }}
            >
              {subtitle}
            </motion.p>
          )}
          {children && (
            <motion.div
              className="mt-6"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              {children}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
