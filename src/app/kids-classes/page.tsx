'use client';

import { useState, useRef, useEffect } from 'react';
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/sections/PageHero";
import Button from "@/components/ui/Button";
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function KidsClassesPage() {
  const [isFormLoaded, setIsFormLoaded] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Function to handle iframe load event
  const handleIframeLoad = () => {
    setIsFormLoaded(true);
  };

  // Handler to adjust iframe height based on content
  useEffect(() => {
    // Function to adjust iframe height
    const adjustIframeHeight = () => {
      try {
        const iframe = iframeRef.current;
        if (iframe && iframe.contentWindow && iframe.contentDocument) {
          // Set up a resize observer to continuously monitor the iframe content size
          const resizeObserver = new ResizeObserver(() => {
            try {
              // Get the full height of the form content
              const formHeight = iframe.contentDocument?.body?.scrollHeight || 1000;
              // Add minimal buffer to ensure everything is visible
              iframe.style.height = `${formHeight + 20}px`;
            } catch {
              console.log("Could not adjust iframe height");
            }
          });

          // Observe the iframe document body
          if (iframe.contentDocument?.body) {
            resizeObserver.observe(iframe.contentDocument.body);
          }

          // Also set an initial height and check periodically
          const initialCheck = () => {
            try {
              const formHeight = iframe.contentDocument?.body?.scrollHeight || 1000;
              iframe.style.height = `${formHeight + 20}px`;
            } catch {
              console.log("Could not set initial iframe height");
            }
          };

          // Initial check after a delay to ensure content is loaded
          setTimeout(initialCheck, 1000);

          // Set up periodic checks for the first minute to handle dynamic content loading
          const intervalId = setInterval(initialCheck, 3000);
          setTimeout(() => clearInterval(intervalId), 60000);

          // Return cleanup function
          return () => {
            resizeObserver.disconnect();
            clearInterval(intervalId);
          };
        }
      } catch (error) {
        console.log("Error setting up iframe height adjustment:", error);
      }
    };

    // Call the function when the iframe loads
    if (isFormLoaded) {
      const cleanup = adjustIframeHeight();
      return cleanup;
    }

    // Add event listener for iframe load
    const iframe = iframeRef.current;
    if (iframe) {
      iframe.addEventListener('load', handleIframeLoad);
    }

    // Clean up event listener when component unmounts
    return () => {
      if (iframe) {
        iframe.removeEventListener('load', handleIframeLoad);
      }
    };
  }, [isFormLoaded]);

  // GA4 Event Tracking for Kids Form
  useEffect(() => {
    const gtag = typeof window !== 'undefined' ? (window as Window & { gtag?: (...args: unknown[]) => void }).gtag : undefined;
    if (!gtag) return;

    // Helper to get traffic source
    const getTrafficSource = () => {
      const referrer = document.referrer;
      if (!referrer) return 'direct';

      if (referrer.includes('google.com')) return 'organic_google';
      if (referrer.includes('bing.com')) return 'organic_bing';
      if (referrer.includes('yahoo.com')) return 'organic_yahoo';
      if (referrer.includes('duckduckgo.com')) return 'organic_duckduckgo';

      return 'referral';
    };

    const trafficSource = getTrafficSource();

    // Track form view when iframe loads
    if (isFormLoaded) {
      gtag('event', 'form_view', {
        form_type: 'kids_signup',
        form_location: 'kids-classes-page',
        traffic_source: trafficSource,
        page_path: window.location.pathname
      });
    }

    // Track iframe interaction
    const handleWindowBlur = () => {
      const iframe = iframeRef.current;
      if (iframe && document.activeElement === iframe) {
        gtag('event', 'form_interaction', {
          form_type: 'kids_signup',
          form_location: 'kids-classes-page',
          traffic_source: trafficSource,
          page_path: window.location.pathname
        });
      }
    };

    window.addEventListener('blur', handleWindowBlur);

    // Track engagement after 30 seconds
    const engagementTimer = setTimeout(() => {
      if (isFormLoaded) {
        gtag('event', 'form_engagement', {
          form_type: 'kids_signup',
          form_location: 'kids-classes-page',
          traffic_source: trafficSource,
          engagement_time: '30s',
          page_path: window.location.pathname
        });
      }
    }, 30000);

    return () => {
      window.removeEventListener('blur', handleWindowBlur);
      clearTimeout(engagementTimer);
    };
  }, [isFormLoaded]);


  return (
    <>
      <Navbar />
      <main>
        <PageHero
          title="KIDS CLASSES"
          imageSrc="/images/Clockwork13.webp"
          imageAlt="Clockwork BJJ Kids Classes"
          subtitle="Ages 4–14"
        />

        {/* Main Content Section */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-16 max-w-3xl mx-auto text-center"
            >
              <p className="font-montserrat text-lg mb-6 text-white/80">
                The children&apos;s program at Clockwork focuses on self-defense, physical education, and personal development. Classes use yoga, calisthenics, and structured drills to build focus, strength, flexibility, coordination, and determination.
              </p>
              <p className="font-montserrat text-lg mb-6 text-white/80">
                Classes run ages 4–14, after school through the week and on Saturday mornings. Kids 9–13 also train Tuesdays and Thursdays at 4:45pm. Parents sign up for a free trial class to start.
              </p>
            </motion.div>



            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-bebas text-3xl md:text-4xl mb-10 tracking-wider text-center"
            >
              PROGRAMS
            </motion.h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
              {[
                {
                  age: 'AGES 4–6',
                  title: 'FOUNDATIONS',
                  body: 'Our youngest group. Curriculum is built around movement, listening, and the core values of jiu-jitsu.',
                  goals: [
                    'Follow instructions and hold attention in a group',
                    'Build confidence and communication',
                    'Improve coordination and balance',
                    'Introduce basic positions and techniques',
                  ],
                },
                {
                  age: 'AGES 6–9',
                  title: 'DEVELOPMENT',
                  body: 'Builds on the 4–6 curriculum with a broader set of techniques. Students begin to understand sparring and how to apply what they learn.',
                  goals: [
                    'Self-discipline and personal responsibility',
                    'Physical awareness and coordination',
                    'Strength, speed, and balance',
                    'Situational and positional sparring',
                  ],
                },
                {
                  age: 'AGES 9–13',
                  title: 'TRANSITION',
                  body: 'The oldest youth group, preparing students to enter the adult program with the confidence and skill they will need to continue.',
                  goals: [
                    'Strong technical foundation',
                    'Sparring skills',
                    'Teamwork',
                    'Self-control',
                  ],
                },
              ].map((program, index) => (
                <motion.div
                  key={program.age}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.15 }}
                  className="bg-zinc-900 border border-zinc-800 p-8"
                >
                  <p className="font-montserrat text-xs tracking-[0.2em] text-white/45 mb-3">{program.age}</p>
                  <h3 className="font-bebas text-3xl mb-4 tracking-wide">{program.title}</h3>
                  <p className="font-montserrat mb-6 text-white/80 text-sm leading-relaxed">{program.body}</p>
                  <h4 className="font-bebas text-lg mb-3 tracking-wide text-white/70">GOALS</h4>
                  <ul className="font-montserrat text-white/70 space-y-2 text-sm">
                    {program.goals.map((goal) => (
                      <li key={goal} className="flex gap-3">
                        <span className="mt-2 h-px w-3 shrink-0 bg-white/40" />
                        <span>{goal}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
            >
              <div className="aspect-video w-full overflow-hidden relative border border-white/10">
                <Image
                  src="/images/kidsclasses.webp"
                  alt="Kids training at Clockwork"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h2 className="font-bebas text-3xl md:text-4xl mb-6 tracking-wider">
                  KIDS BJJ IN NEW YORK CITY
                </h2>
                <p className="font-montserrat mb-6 text-white/80">
                  Structured curriculum, small class ratios, and a disciplined training environment.
                </p>
                <ul className="font-montserrat text-white/70 space-y-3">
                  {[
                    'Age-specific classes: 4–6, 6–9, and 9–13',
                    'Coordination, strength, and confidence',
                    'After-school and weekend times',
                  ].map((highlight) => (
                    <li key={highlight} className="flex gap-3">
                      <span className="mt-2.5 h-px w-4 shrink-0 bg-white/40" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-12"
            >
              <div>
                <div className="text-center mb-12">
                  <h2 className="font-bebas text-3xl md:text-4xl mb-4 tracking-wider">
                    START A FREE TRIAL
                  </h2>
                  <p className="font-montserrat text-lg max-w-3xl mx-auto text-white/70">
                    Sign up for a complimentary class.
                  </p>
                </div>

                {/* Form Container */}
                {/* ZenPlanner Form Iframe */}
                <div className="w-full relative">
                  {/* Loading Indicator */}
                  {!isFormLoaded && (
                    <div className="h-[1000px] flex items-center justify-center bg-black/50">
                      <div className="flex flex-col items-center">
                        <div className="relative w-20 h-20 mb-6">
                          <div className="absolute top-0 left-0 w-full h-full border-4 border-white/10 animate-pulse"></div>
                          <div className="absolute top-0 left-0 w-full h-full border-t-4 border-white animate-spin"></div>
                        </div>
                        <p className="font-montserrat text-xl">Loading form...</p>
                        <p className="font-montserrat text-white/60 mt-2">Please wait while we prepare your registration</p>
                      </div>
                    </div>
                  )}

                  <iframe
                    ref={iframeRef}
                    src="https://kids.clockworkbjj.com/"
                    width="100%"
                    height="1000"
                    style={{
                      border: 0,
                      background: 'transparent',
                      minHeight: '1000px',
                      width: '100%',
                      overflow: 'hidden'
                    }}
                    onLoad={handleIframeLoad}
                    title="Clockwork BJJ Kids Sign Up Form"
                    className={`bg-transparent ${!isFormLoaded ? 'hidden' : 'block'}`}
                    frameBorder="0"
                    scrolling="no"

                  ></iframe>
                </div>
              </div>
            </motion.div>

            {/* CTA Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-6 text-center"
            >
              <h3 className="font-bebas text-2xl md:text-3xl mb-4 tracking-wider">NEED MORE INFO?</h3>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button href="/faq" variant="outline">VIEW FAQ</Button>
                <Button href="/contact">CONTACT US</Button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
