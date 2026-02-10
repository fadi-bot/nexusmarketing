import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Client logos as SVG components for crisp rendering
const logos = [
  { name: 'Stripe', svg: (
    <svg viewBox="0 0 60 25" className="h-6 lg:h-8 w-auto">
      <path fill="currentColor" d="M59.64 14.28h-8.06c.19 1.93 1.6 2.55 3.2 2.55 1.64 0 2.96-.37 4.05-.95v3.32a10.09 10.09 0 0 1-4.56 1c-4.01 0-6.83-2.5-6.83-7.48 0-4.19 2.39-7.52 6.3-7.52 3.92 0 5.96 3.28 5.96 7.5 0 .4-.02 1.26-.06 1.58zm-6.3-5.63c-.94 0-1.87.73-2.02 2.48h4.04c-.05-1.62-.81-2.48-2.02-2.48zM38.74 5.32v8.17c0 2.24.87 3.02 2.18 3.02.87 0 1.58-.27 2.23-.73v3.42c-.73.46-1.73.84-3.06.84-3.28 0-5.37-2.07-5.37-6.23V5.32h-2.5V2.14h2.5V-1.5h4.02v3.64h3.42v3.18h-3.42zM31.03 5.32v8.17c0 2.24.87 3.02 2.18 3.02.87 0 1.58-.27 2.23-.73v3.42c-.73.46-1.73.84-3.06.84-3.28 0-5.37-2.07-5.37-6.23V5.32h-2.5V2.14h2.5V-1.5h4.02v3.64h3.42v3.18h-3.42zM20.14 18.2c-1.08 0-1.87-.19-2.39-.46v-3.37c.54.27 1.25.46 2.07.46 1.08 0 1.73-.46 1.73-1.62V2.14h4.02v11.52c0 3.17-2.02 4.54-4.43 4.54zM20.52.06c1.4 0 2.42 1.02 2.42 2.34 0 1.32-1.02 2.34-2.42 2.34-1.37 0-2.39-1.02-2.39-2.34C18.13 1.08 19.15.06 20.52.06zM10.06 18.2c-4.27 0-6.67-2.77-6.67-7.5 0-4.73 2.42-7.5 6.67-7.5 4.27 0 6.67 2.77 6.67 7.5 0 4.73-2.42 7.5-6.67 7.5zm0-3.45c1.78 0 2.55-1.48 2.55-4.05 0-2.58-.78-4.05-2.55-4.05-1.78 0-2.55 1.48-2.55 4.05 0 2.58.78 4.05 2.55 4.05z"/>
    </svg>
  )},
  { name: 'Notion', svg: (
    <svg viewBox="0 0 100 25" className="h-6 lg:h-8 w-auto">
      <path fill="currentColor" d="M6.25.5h-5C.56.5 0 1.06 0 1.75v21.5c0 .69.56 1.25 1.25 1.25h5c.69 0 1.25-.56 1.25-1.25V1.75C7.5 1.06 6.94.5 6.25.5zm17.5 0h-5c-.69 0-1.25.56-1.25 1.25v21.5c0 .69.56 1.25 1.25 1.25h5c.69 0 1.25-.56 1.25-1.25V1.75c0-.69-.56-1.25-1.25-1.25zM25 12.5L12.5.5v24l12.5-12zM87.5.5h-5c-.69 0-1.25.56-1.25 1.25v13.75L68.75.5h-5c-.69 0-1.25.56-1.25 1.25v21.5c0 .69.56 1.25 1.25 1.25h5c.69 0 1.25-.56 1.25-1.25V9.5l12.5 14.75h5c.69 0 1.25-.56 1.25-1.25V1.75c0-.69-.56-1.25-1.25-1.25zM50 .5c-6.9 0-12.5 5.6-12.5 12.5S43.1 25.5 50 25.5s12.5-5.6 12.5-12.5S56.9.5 50 .5zm0 18.75c-3.45 0-6.25-2.8-6.25-6.25s2.8-6.25 6.25-6.25 6.25 2.8 6.25 6.25-2.8 6.25-6.25 6.25z"/>
    </svg>
  )},
  { name: 'Figma', svg: (
    <svg viewBox="0 0 38 57" className="h-6 lg:h-8 w-auto">
      <path fill="currentColor" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z"/>
      <path fill="currentColor" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z"/>
      <path fill="currentColor" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z"/>
      <path fill="currentColor" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z"/>
      <path fill="currentColor" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z"/>
    </svg>
  )},
  { name: 'Slack', svg: (
    <svg viewBox="0 0 54 54" className="h-6 lg:h-8 w-auto">
      <path fill="currentColor" d="M19.71 0a5.34 5.34 0 0 0-5.33 5.33v5.34h5.33a5.34 5.34 0 0 0 0-10.67zM0 14.05a5.34 5.34 0 0 1 5.33-5.33h5.34v10.67H5.33A5.34 5.34 0 0 1 0 14.05zM14.38 19.71a5.34 5.34 0 0 1 5.33-5.33h5.34v5.33a5.34 5.34 0 1 1-10.67 0zM14.38 34.24a5.34 5.34 0 0 0 5.33 5.33h5.34v-5.33a5.34 5.34 0 1 0-10.67 0zM0 34.24a5.34 5.34 0 0 1 5.33-5.33h5.34v10.67H5.33A5.34 5.34 0 0 1 0 34.24zM19.71 48.62a5.34 5.34 0 0 0 5.33 5.33h5.34v-5.33a5.34 5.34 0 1 0-10.67 0zM34.24 39.95a5.34 5.34 0 0 0 5.33-5.33V29.28h-5.33a5.34 5.34 0 1 0 0 10.67zM34.24 25.42a5.34 5.34 0 0 1 5.33-5.33h5.34v10.67h-5.34a5.34 5.34 0 0 1-5.33-5.34zM48.62 14.05a5.34 5.34 0 0 0-5.33-5.33h-5.34v10.67h5.34a5.34 5.34 0 0 0 5.33-5.34zM48.62 34.24a5.34 5.34 0 0 1-5.33 5.33h-5.34V28.9h5.34a5.34 5.34 0 0 1 5.33 5.34z"/>
    </svg>
  )},
  { name: 'Vercel', svg: (
    <svg viewBox="0 0 76 65" className="h-5 lg:h-6 w-auto">
      <path fill="currentColor" d="M37.53 0 75.06 65H0L37.53 0z"/>
    </svg>
  )},
  { name: 'Linear', svg: (
    <svg viewBox="0 0 100 100" className="h-6 lg:h-8 w-auto">
      <path fill="currentColor" d="M1.22 61.52 38.48 98.78A49.97 49.97 0 0 0 98.78 38.48L61.52 1.22A50.1 50.1 0 0 1 100 50c0 27.61-22.39 50-50 50S0 77.61 0 50c0-16.95 8.43-31.93 21.33-41.03l30.2 30.2L61.52 29.18 31.33-1.02A49.97 49.97 0 0 0 1.22 61.52z"/>
    </svg>
  )},
  { name: 'Raycast', svg: (
    <svg viewBox="0 0 64 64" className="h-6 lg:h-8 w-auto">
      <path fill="currentColor" d="M32 0C14.33 0 0 14.33 0 32s14.33 32 32 32 32-14.33 32-32S49.67 0 32 0zm0 58.67C17.27 58.67 5.33 46.73 5.33 32S17.27 5.33 32 5.33 58.67 17.27 58.67 32 46.73 58.67 32 58.67z"/>
      <path fill="currentColor" d="M32 16L16 32l16 16 16-16L32 16zm0 26.67L21.33 32 32 21.33 42.67 32 32 42.67z"/>
    </svg>
  )},
  { name: 'Arc', svg: (
    <svg viewBox="0 0 48 48" className="h-6 lg:h-8 w-auto">
      <circle cx="24" cy="24" r="20" fill="none" stroke="currentColor" strokeWidth="4"/>
      <circle cx="24" cy="24" r="8" fill="currentColor"/>
    </svg>
  )},
];

const ClientLogos = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.client-header',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 lg:py-28 bg-nexus-black overflow-hidden"
    >
      <div className="px-6 lg:px-12 mb-12">
        <div className="max-w-7xl mx-auto text-center">
          <div className="client-header font-mono text-xs tracking-[0.14em] text-nexus-coral uppercase mb-4">
            Trusted By
          </div>
          <h2 className="client-header font-display text-3xl lg:text-4xl text-nexus-white uppercase">
            Brands We Work With
          </h2>
        </div>
      </div>

      {/* Marquee container */}
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-nexus-black to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-nexus-black to-transparent z-10" />

        {/* Scrolling logos */}
        <div className="flex animate-marquee">
          {[...logos, ...logos].map((logo, index) => (
            <div
              key={`${logo.name}-${index}`}
              className="flex-shrink-0 mx-8 lg:mx-16 text-nexus-gray/60 hover:text-nexus-white transition-colors duration-300"
            >
              {logo.svg}
            </div>
          ))}
        </div>
      </div>

      {/* Stats row */}
      <div className="px-6 lg:px-12 mt-16 lg:mt-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {[
              { value: '150+', label: 'Clients Worldwide' },
              { value: '$50M+', label: 'Ad Spend Managed' },
              { value: '340%', label: 'Avg. ROAS Increase' },
              { value: '12', label: 'Industry Awards' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="font-display text-4xl lg:text-5xl text-nexus-coral mb-2">
                  {stat.value}
                </div>
                <div className="text-nexus-gray text-sm lg:text-base">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientLogos;
