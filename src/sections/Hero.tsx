import { useEffect, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Play } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const headlineRefs = useRef<HTMLDivElement[]>([]);

  // Entrance animation on load
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      // Image entrance
      tl.fromTo(
        imageRef.current,
        { opacity: 0, scale: 1.06, x: '-6vw' },
        { opacity: 1, scale: 1, x: 0, duration: 0.9 },
        0
      );

      // Headline lines stagger
      tl.fromTo(
        headlineRefs.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.08, duration: 0.7 },
        0.2
      );

      // Subheadline and CTAs
      tl.fromTo(
        '.hero-subtext',
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.12, duration: 0.6 },
        0.5
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Scroll-driven exit animation
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset elements when scrolling back to top
            gsap.set(imageRef.current, { opacity: 1, x: 0, scale: 1 });
            gsap.set(contentRef.current, { opacity: 1, x: 0 });
            gsap.set('.hero-subtext', { opacity: 1, y: 0 });
          },
        },
      });

      // Image exit (70% - 100%)
      scrollTl.fromTo(
        imageRef.current,
        { x: 0, opacity: 1, scale: 1 },
        { x: '-18vw', opacity: 0, scale: 1.04, ease: 'power2.in' },
        0.7
      );

      // Content exit
      scrollTl.fromTo(
        contentRef.current,
        { x: 0, opacity: 1 },
        { x: '10vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      // Subtext exit
      scrollTl.fromTo(
        '.hero-subtext',
        { y: 0, opacity: 1 },
        { y: '6vh', opacity: 0, ease: 'power2.in' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const addToHeadlineRefs = (el: HTMLDivElement | null) => {
    if (el && !headlineRefs.current.includes(el)) {
      headlineRefs.current.push(el);
    }
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="section-pinned bg-nexus-black z-10"
      style={{ height: '100vh' }}
    >
      {/* Gradient blob */}
      <div
        className="gradient-blob w-[600px] h-[600px] bg-nexus-coral/20 -top-48 -right-48"
        style={{ filter: 'blur(120px)' }}
      />

      {/* Left portrait image */}
      <div className="absolute left-0 top-0 w-full lg:w-[52vw] h-full">
        <img
          ref={imageRef}
          src="/hero_portrait.jpg"
          alt="Creative professional"
          className="w-full h-full object-cover object-center"
        />
        {/* Gradient overlay for mobile */}
        <div className="absolute inset-0 bg-gradient-to-t from-nexus-black via-nexus-black/50 to-transparent lg:hidden" />
        {/* Subtle gradient overlay for desktop */}
        <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-nexus-black/80" />
      </div>

      {/* Right content */}
      <div
        ref={contentRef}
        className="absolute left-0 lg:left-[60vw] right-0 top-0 h-full flex flex-col justify-center px-6 lg:px-0 lg:pr-12"
      >
        <div className="max-w-xl">
          {/* Eyebrow */}
          <div className="font-mono text-xs tracking-[0.14em] text-nexus-coral uppercase mb-6">
            Nexus Marketing
          </div>

          {/* Headline */}
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-nexus-white uppercase leading-[0.88] mb-8">
            <div ref={addToHeadlineRefs}>We Grow</div>
            <div ref={addToHeadlineRefs}>Brands</div>
            <div ref={addToHeadlineRefs} className="text-nexus-coral">
              That Matter
            </div>
          </h1>

          {/* Subheadline */}
          <p className="hero-subtext text-lg lg:text-xl text-nexus-gray mb-10 max-w-md">
            Strategy, creative, and paid media—built for modern teams.
          </p>

          {/* CTAs */}
          <div className="hero-subtext flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => scrollToSection('#contact')}
              className="btn-primary flex items-center justify-center gap-2"
            >
              Start a project
              <ArrowRight size={18} />
            </button>
            <button
              onClick={() => scrollToSection('#case-studies')}
              className="btn-secondary flex items-center justify-center gap-2"
            >
              <Play size={18} />
              View selected work
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
