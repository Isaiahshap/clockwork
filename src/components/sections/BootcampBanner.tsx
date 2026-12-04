'use client';

import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';

export default function BootcampBanner() {
  return (
    <section className="w-full bg-black/40 border-y border-white/10 py-3 px-4 sm:px-6 lg:px-8">
      <motion.div
        className="max-w-7xl mx-auto"
        initial={{ opacity: 0, y: -5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4 text-center">
          <p className="font-bebas text-sm md:text-base lg:text-lg text-white/90 tracking-wide">
            <span className="block md:inline">JANUARY BOOTCAMP STARTS JANUARY 12TH · WEEKENDS JANUARY 16TH</span>
          </p>
          <Button href="/bootcamp" variant="red" size="xs">
            SIGN UP NOW
          </Button>
        </div>
      </motion.div>
    </section>
  );
}

