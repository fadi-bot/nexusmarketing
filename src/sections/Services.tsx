import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Search, FileText, Target, Palette, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Search,
    title: 'SEO',
    subtitle: 'Search Engine Optimization',
    description:
      'We map the market, the message, and the moment—so every campaign lands with the right people, in the right place, at the right time.',
    cta: 'Explore our approach',
    image: '/city_aerial_1.jpg',
    position: 'left',
  },
  {
    icon: FileText,
    title: 'Content',
    subtitle: 'Content Marketing',
    description:
      'From scripts to scroll-stopping visuals, we build content systems that keep your brand consistent—and your audience engaged.',
    cta: 'See recent work',
    image: '/city_aerial_2.jpg',
    position: 'right',
  },
  {
    icon: Target,
    title: 'Paid Ads',
    subtitle: 'Performance Marketing',
    description:
      'We plan, launch, and learn—testing creative, audiences, and placements to drive measurable growth without wasted spend.',
    cta: 'Learn how we optimize',
    image: '/city_aerial_3.jpg',
    position: 'left',
  },
  {
    icon: Palette,
    title: 'Branding',
    subtitle: 'Brand Systems',
    description:
      'One campaign, many formats. We adapt your story for feeds, stories, search, and short-form—without losing your brand voice.',
    cta: 'View platform capabilities',
    image: '/city_aerial_4.jpg',
    position: 'right',
  },
];

const ServiceCard = ({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;
    const image = imageRef.current;
    if (!section || !card || !image) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      // Image animation
      scrollTl.fromTo(
        image,
        { scale: 1.1, y: '8vh', opacity: 0.7 },
        { scale: 1, y: 0, opacity: 1, ease: 'none' },
        0
      );
      scrollTl.fromTo(
        image,
        { scale: 1, y: 0, opacity: 1 },
        { scale: 1.06, y: '-6vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      // Card animation
      const cardStartX = service.position === 'left' ? '-55vw' : '55vw';
      const cardEndX = service.position === 'left' ? '-40vw' : '40vw';

      scrollTl.fromTo(
        card,
        { x: cardStartX, opacity: 0, rotate: service.position === 'left' ? -1.5 : 1.5 },
        { x: 0, opacity: 1, rotate: 0, ease: 'none' },
        0
      );
      scrollTl.fromTo(
        card,
        { x: 0, opacity: 1 },
        { x: cardEndX, opacity: 0, ease: 'power2.in' },
        0.7
      );

      // Text stagger
      scrollTl.fromTo(
        `.service-text-${index}`,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.05, ease: 'none' },
        0.05
      );
    }, section);

    return () => ctx.revert();
  }, [service.position, index]);

  const Icon = service.icon;

  return (
    <section
      ref={sectionRef}
      className="section-pinned"
      style={{ zIndex: 20 + index }}
    >
      {/* Background image */}
      <img
        ref={imageRef}
        src={service.image}
        alt={service.title}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark overlay */}
      <div
        className={`absolute inset-0 ${
          service.position === 'left'
            ? 'bg-gradient-to-r from-nexus-black/80 via-nexus-black/40 to-transparent'
            : 'bg-gradient-to-l from-nexus-black/80 via-nexus-black/40 to-transparent'
        }`}
      />

      {/* Floating card */}
      <div
        ref={cardRef}
        className={`absolute top-[18vh] ${
          service.position === 'left' ? 'left-[7vw]' : 'right-[7vw]'
        } w-[min(520px,85vw)] lg:w-[min(520px,40vw)]`}
      >
        <div className="glass-card p-8 lg:p-10">
          {/* Icon */}
          <div className={`service-text-${index} w-14 h-14 rounded-xl bg-nexus-coral/10 flex items-center justify-center mb-6`}>
            <Icon className="w-7 h-7 text-nexus-coral" />
          </div>

          {/* Title */}
          <div className={`service-text-${index} font-mono text-xs tracking-[0.14em] text-nexus-coral uppercase mb-3`}>
            {service.subtitle}
          </div>

          <h2 className={`service-text-${index} font-display text-3xl lg:text-4xl text-nexus-white uppercase leading-tight mb-6`}>
            {service.title}
          </h2>

          {/* Description */}
          <p className={`service-text-${index} text-nexus-gray text-base lg:text-lg leading-relaxed mb-8`}>
            {service.description}
          </p>

          {/* CTA */}
          <button className={`service-text-${index} group flex items-center gap-2 text-nexus-white font-medium hover:text-nexus-coral transition-colors`}>
            {service.cta}
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const headerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        header.querySelectorAll('.services-header-text'),
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: header,
            start: 'top 80%',
          },
        }
      );
    }, header);

    return () => ctx.revert();
  }, []);

  return (
    <div id="services" className="relative">
      {/* Section header */}
      <div
        ref={headerRef}
        className="py-24 lg:py-32 px-6 lg:px-12 bg-nexus-black"
      >
        <div className="max-w-7xl mx-auto text-center">
          <div className="services-header-text font-mono text-xs tracking-[0.14em] text-nexus-coral uppercase mb-4">
            What We Do
          </div>
          <h2 className="services-header-text font-display text-4xl lg:text-6xl text-nexus-white uppercase mb-6">
            Services That Drive Growth
          </h2>
          <p className="services-header-text text-nexus-gray text-lg max-w-2xl mx-auto">
            Full-stack marketing solutions designed to elevate your brand and deliver measurable results.
          </p>
        </div>
      </div>

      {/* Service cards */}
      {services.map((service, index) => (
        <ServiceCard key={service.title} service={service} index={index} />
      ))}
    </div>
  );
};

export default Services;
