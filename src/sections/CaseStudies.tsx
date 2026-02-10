import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, TrendingUp, Users, Eye } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const caseStudies = [
  {
    id: 1,
    title: 'TechFlow Rebrand',
    category: 'Branding & Strategy',
    image: '/case_study_1.jpg',
    stats: [
      { icon: TrendingUp, value: '+156%', label: 'Brand Awareness' },
      { icon: Users, value: '2.4M', label: 'New Users' },
    ],
    description:
      'Complete brand overhaul for a B2B SaaS platform, resulting in 3x increase in qualified leads.',
    color: '#D84A4A',
  },
  {
    id: 2,
    title: 'Luxe Commerce',
    category: 'Paid Media & SEO',
    image: '/case_study_2.jpg',
    stats: [
      { icon: Eye, value: '8.2M', label: 'Impressions' },
      { icon: TrendingUp, value: '+420%', label: 'Revenue Growth' },
    ],
    description:
      'Integrated performance marketing campaign that transformed a luxury retailer\'s digital presence.',
    color: '#4A90D8',
  },
  {
    id: 3,
    title: 'DataPulse Analytics',
    category: 'Content & Social',
    image: '/case_study_3.jpg',
    stats: [
      { icon: Users, value: '+89%', label: 'Engagement Rate' },
      { icon: TrendingUp, value: '12x', label: 'Content Reach' },
    ],
    description:
      'Content strategy and social media management that built a thriving community of data professionals.',
    color: '#4AD8A2',
  },
];

const CaseStudies = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const cards = cardsRef.current;
    if (!section || !cards) return;

    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        '.case-header',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
          },
        }
      );

      // Cards stagger animation
      gsap.fromTo(
        cards.children,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: cards,
            start: 'top 75%',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="case-studies"
      ref={sectionRef}
      className="py-24 lg:py-32 bg-nexus-black relative"
    >
      {/* Background gradient blob */}
      <div
        className="gradient-blob w-[500px] h-[500px] bg-nexus-coral/10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ filter: 'blur(150px)' }}
      />

      <div className="relative px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16">
            <div>
              <div className="case-header font-mono text-xs tracking-[0.14em] text-nexus-coral uppercase mb-4">
                Case Studies
              </div>
              <h2 className="case-header font-display text-4xl lg:text-6xl text-nexus-white uppercase">
                Results You<br />Can See
              </h2>
            </div>
            <p className="case-header text-nexus-gray text-lg max-w-md mt-6 lg:mt-0">
              From launch to scale, we track what matters—so you can defend the spend and plan the next move with confidence.
            </p>
          </div>

          {/* Case study cards */}
          <div ref={cardsRef} className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {caseStudies.map((study) => (
              <div
                key={study.id}
                className="group relative bg-nexus-black/50 border border-white/5 rounded-2xl overflow-hidden hover:border-white/10 transition-all duration-500"
              >
                {/* Image */}
                <div className="relative h-64 lg:h-72 overflow-hidden">
                  <img
                    src={study.image}
                    alt={study.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-nexus-black via-nexus-black/50 to-transparent" />
                  
                  {/* Category badge */}
                  <div className="absolute top-4 left-4">
                    <span
                      className="px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider"
                      style={{ backgroundColor: `${study.color}20`, color: study.color }}
                    >
                      {study.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 lg:p-8">
                  <h3 className="font-display text-2xl text-nexus-white mb-3 group-hover:text-nexus-coral transition-colors">
                    {study.title}
                  </h3>
                  <p className="text-nexus-gray text-sm mb-6 line-clamp-2">
                    {study.description}
                  </p>

                  {/* Stats */}
                  <div className="flex gap-6 mb-6">
                    {study.stats.map((stat, idx) => {
                      const Icon = stat.icon;
                      return (
                        <div key={idx} className="flex items-center gap-2">
                          <Icon className="w-4 h-4 text-nexus-coral" />
                          <div>
                            <div className="font-display text-lg text-nexus-white">
                              {stat.value}
                            </div>
                            <div className="text-xs text-nexus-gray">{stat.label}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* CTA */}
                  <button className="flex items-center gap-2 text-nexus-white font-medium group/btn">
                    Read case study
                    <ArrowUpRight className="w-5 h-5 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* View all button */}
          <div className="mt-12 text-center">
            <button className="btn-secondary inline-flex items-center gap-2">
              View all case studies
              <ArrowUpRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
