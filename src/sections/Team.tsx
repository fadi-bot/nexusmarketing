import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Linkedin, Twitter, Mail } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const teamMembers = [
  {
    name: 'Marcus Chen',
    role: 'Founder & CEO',
    image: '/team_1.jpg',
    bio: 'Former Google marketing lead with 15+ years scaling brands globally.',
    social: {
      linkedin: '#',
      twitter: '#',
      email: 'marcus@nexus.com',
    },
  },
  {
    name: 'Sarah Mitchell',
    role: 'Creative Director',
    image: '/team_2.jpg',
    bio: 'Award-winning creative strategist who believes in data-driven storytelling.',
    social: {
      linkedin: '#',
      twitter: '#',
      email: 'sarah@nexus.com',
    },
  },
  {
    name: 'David Park',
    role: 'Head of Performance',
    image: '/team_3.jpg',
    bio: 'Performance marketing expert specializing in ROAS optimization.',
    social: {
      linkedin: '#',
      twitter: '#',
      email: 'david@nexus.com',
    },
  },
  {
    name: 'Elena Rodriguez',
    role: 'Strategy Lead',
    image: '/team_4.jpg',
    bio: 'Brand strategist with a passion for turning insights into action.',
    social: {
      linkedin: '#',
      twitter: '#',
      email: 'elena@nexus.com',
    },
  },
];

const Team = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const cards = cardsRef.current;
    if (!section || !cards) return;

    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        '.team-header',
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

      // Cards animation with stagger
      gsap.fromTo(
        cards.children,
        { y: 50, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.1,
          duration: 0.6,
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
      id="team"
      ref={sectionRef}
      className="py-24 lg:py-32 bg-nexus-black relative overflow-hidden"
    >
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src="/city_aerial_5.jpg"
          alt="Background"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-nexus-black via-nexus-black/90 to-nexus-black" />
      </div>

      <div className="relative px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 lg:mb-20">
            <div className="team-header font-mono text-xs tracking-[0.14em] text-nexus-coral uppercase mb-4">
              Our Team
            </div>
            <h2 className="team-header font-display text-4xl lg:text-6xl text-nexus-white uppercase mb-6">
              An Extension Of<br />Your Team
            </h2>
            <p className="team-header text-nexus-gray text-lg max-w-2xl mx-auto">
              Weekly standups, shared docs, and fast feedback loops. We operate like an in-house team—without the overhead.
            </p>
          </div>

          {/* Team grid */}
          <div
            ref={cardsRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
          >
            {teamMembers.map((member) => (
              <div
                key={member.name}
                className="group relative"
              >
                <div className="relative overflow-hidden rounded-2xl bg-nexus-black/50 border border-white/5 hover:border-nexus-coral/30 transition-all duration-500">
                  {/* Image */}
                  <div className="relative h-72 lg:h-80 overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-nexus-black via-nexus-black/30 to-transparent" />
                    
                    {/* Social links - appear on hover */}
                    <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <a
                        href={member.social.linkedin}
                        className="w-10 h-10 rounded-full bg-nexus-black/60 backdrop-blur-sm flex items-center justify-center text-nexus-white hover:bg-nexus-coral hover:text-nexus-black transition-colors"
                        aria-label={`${member.name}'s LinkedIn`}
                      >
                        <Linkedin className="w-4 h-4" />
                      </a>
                      <a
                        href={member.social.twitter}
                        className="w-10 h-10 rounded-full bg-nexus-black/60 backdrop-blur-sm flex items-center justify-center text-nexus-white hover:bg-nexus-coral hover:text-nexus-black transition-colors"
                        aria-label={`${member.name}'s Twitter`}
                      >
                        <Twitter className="w-4 h-4" />
                      </a>
                      <a
                        href={`mailto:${member.social.email}`}
                        className="w-10 h-10 rounded-full bg-nexus-black/60 backdrop-blur-sm flex items-center justify-center text-nexus-white hover:bg-nexus-coral hover:text-nexus-black transition-colors"
                        aria-label={`Email ${member.name}`}
                      >
                        <Mail className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="font-display text-xl text-nexus-white mb-1 group-hover:text-nexus-coral transition-colors">
                      {member.name}
                    </h3>
                    <div className="font-mono text-xs tracking-wider text-nexus-coral uppercase mb-3">
                      {member.role}
                    </div>
                    <p className="text-nexus-gray text-sm leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Join us CTA */}
          <div className="mt-16 lg:mt-20 text-center">
            <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 lg:p-8 rounded-2xl bg-white/5 border border-white/5">
              <div className="text-left">
                <div className="font-display text-xl text-nexus-white mb-1">
                  Want to join our team?
                </div>
                <div className="text-nexus-gray text-sm">
                  We're always looking for talented people.
                </div>
              </div>
              <button className="btn-primary whitespace-nowrap">
                View open roles
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
