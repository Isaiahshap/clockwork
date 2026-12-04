'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Button from '@/components/ui/Button';

export default function BootcampPromo() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="bg-gradient-to-r from-zinc-900 to-black border border-zinc-800 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            <div className="relative h-64 md:h-auto">
              <Image
                src="/images/hero-bg3.webp"
                alt="BJJ Bootcamp"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="bg-black/70 px-6 py-3">
                  <h3 className="font-bebas text-3xl text-white tracking-wider">BJJ BOOTCAMP</h3>
                </div>
              </div>
            </div>
            <div className="p-8">
              <h3 className="font-bebas text-2xl mb-4 tracking-wide">JANUARY BOOTCAMP — STARTS JANUARY 12TH</h3>
              <p className="font-montserrat mb-6">
                Join our 4-week Beginners Bootcamp. Eight classes, eight hours, limited to 14 people:
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center">
                  <svg className="w-5 h-5 mr-3 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                  </svg>
                  <span className="font-montserrat">Weeknights: Tue & Thu, 7:30–8:30 PM, starting January 12th</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 mr-3 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                  </svg>
                  <span className="font-montserrat">Weekends: Sat & Sun, 3:00–4:00 PM, starting January 16th</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 mr-3 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                  </svg>
                  <span className="font-montserrat">Foundational moves, positions, and realistic self-defense</span>
                </li>
              </ul>
              <div className="bg-zinc-800/50 p-4 border border-zinc-700 mb-6">
                <p className="font-montserrat text-center">
                  <span className="font-bebas text-xl tracking-wide">$325</span> — 8 classes, 8 hours
                </p>
              </div>
              <div className="flex justify-center md:justify-start">
                <Button href="/bootcamp">SIGN UP NOW</Button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

