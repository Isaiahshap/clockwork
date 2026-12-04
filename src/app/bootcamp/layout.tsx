import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'BJJ Bootcamp | January 12 | Clockwork BJJ NYC',
  description:
    "January Beginners Bootcamp starts January 12th at 7:30 PM, with a weekend group January 16th at 3:00 PM. 8 classes, 8 hours, $325 at Clockwork BJJ NYC.",
  keywords: ['bjj bootcamp nyc', 'brazilian jiu jitsu intensive training', 'clockwork bjj bootcamp', 'bjj workshop manhattan', 'intensive martial arts training nyc'],
  openGraph: {
    title: 'BJJ Bootcamp — January 12 | Clockwork NYC',
    description:
      'January bootcamp starts January 12th at 7:30 PM (Tue/Thu) or January 16th at 3:00 PM (Sat/Sun). 4 weeks, 8 classes, $325.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Clockwork Brazilian Jiu-Jitsu',
    images: [
      {
        url: '/images/hero-bg3.webp',
        width: 1200,
        height: 630,
        alt: 'BJJ Bootcamp Training'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BJJ Bootcamp — January 12 | Clockwork NYC',
    description:
      'January bootcamp January 12th at 7:30 PM or January 16th at 3:00 PM — 4-week beginners course at Clockwork BJJ.',
    images: ['/images/hero-bg3.webp']
  },
  alternates: {
    canonical: 'https://www.clockworkbjj.com/bootcamp'
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function BootcampLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Structured Data for Event/Workshop */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Event",
                "name": "Intro to Jiu Jitsu — January 12",
                "description": "4-week, 8-class beginners course for 14 people. Classes are held Tuesdays and Thursdays from 7:30–8:30 PM. Learn foundational moves and positions in jiu jitsu and realistic self-defense.",
                "startDate": "2027-01-12T19:30:00-05:00",
                "endDate": "2027-02-04T20:30:00-05:00",
                "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
                "eventStatus": "https://schema.org/EventScheduled",
                "maximumAttendeeCapacity": 14,
                "offers": {
                  "@type": "Offer",
                  "price": "325.00",
                  "priceCurrency": "USD",
                  "availability": "https://schema.org/InStock",
                  "url": "https://www.clockworkbjj.com/bootcamp"
                },
                "organizer": {
                  "@type": "Organization",
                  "name": "Clockwork Brazilian Jiu-Jitsu"
                },
                "location": {
                  "@type": "Place",
                  "name": "Clockwork BJJ",
                  "address": "650 Broadway, 2nd Floor\nNew York City, NY 10012\nUSA"
                },
                "audience": {
                  "@type": "Audience",
                  "audienceType": "Beginners new to Brazilian Jiu-Jitsu"
                },
                "about": "Beginner Brazilian Jiu-Jitsu course",
                "teaches": "Foundational jiu jitsu moves and positions, realistic self-defense"
              },
              {
                "@type": "Event",
                "name": "Intro to Jiu Jitsu — January 16",
                "description": "4-week, 8-class beginners course for 14 people. Classes are held Saturdays and Sundays from 3:00–4:00 PM. Learn foundational moves and positions in jiu jitsu and realistic self-defense.",
                "startDate": "2027-01-16T15:00:00-05:00",
                "endDate": "2027-02-07T16:00:00-05:00",
                "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
                "eventStatus": "https://schema.org/EventScheduled",
                "maximumAttendeeCapacity": 14,
                "offers": {
                  "@type": "Offer",
                  "price": "325.00",
                  "priceCurrency": "USD",
                  "availability": "https://schema.org/InStock",
                  "url": "https://www.clockworkbjj.com/bootcamp"
                },
                "organizer": {
                  "@type": "Organization",
                  "name": "Clockwork Brazilian Jiu-Jitsu"
                },
                "location": {
                  "@type": "Place",
                  "name": "Clockwork BJJ",
                  "address": "650 Broadway, 2nd Floor\nNew York City, NY 10012\nUSA"
                },
                "audience": {
                  "@type": "Audience",
                  "audienceType": "Beginners new to Brazilian Jiu-Jitsu"
                },
                "about": "Beginner Brazilian Jiu-Jitsu course",
                "teaches": "Foundational jiu jitsu moves and positions, realistic self-defense"
              }
            ]
          })
        }}
      />
      {children}
    </>
  );
}
