import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Send, Mail, MapPin, ArrowRight, CheckCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const budgetRanges = [
  'Under $10,000',
  '$10,000 - $25,000',
  '$25,000 - $50,000',
  '$50,000 - $100,000',
  '$100,000+',
];

const Contact = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    budget: '',
    message: '',
  });

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        '.contact-header',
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

      // Form animation
      gsap.fromTo(
        '.contact-form',
        { x: 50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
          },
        }
      );

      // Info animation
      gsap.fromTo(
        '.contact-info',
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        company: '',
        budget: '',
        message: '',
      });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-24 lg:py-32 relative overflow-hidden"
      style={{ backgroundColor: '#6B2A2A' }}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-nexus-black/40 via-transparent to-nexus-black/60" />

      <div className="relative px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Left column - Info */}
            <div className="contact-info">
              <div className="font-mono text-xs tracking-[0.14em] text-nexus-coral uppercase mb-4">
                Get In Touch
              </div>
              <h2 className="font-display text-4xl lg:text-6xl text-nexus-white uppercase mb-6">
                Ready When<br />You Are.
              </h2>
              <p className="text-nexus-gray text-lg mb-10 max-w-md">
                Share a few details and we'll reply within 2 business days. Let's build something amazing together.
              </p>

              {/* Contact details */}
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-nexus-coral/10 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-nexus-coral" />
                  </div>
                  <div>
                    <div className="text-sm text-nexus-gray mb-1">Email us</div>
                    <a
                      href="mailto:hello@nexusmarketing.studio"
                      className="text-nexus-white hover:text-nexus-coral transition-colors"
                    >
                      hello@nexusmarketing.studio
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-nexus-coral/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-nexus-coral" />
                  </div>
                  <div>
                    <div className="text-sm text-nexus-gray mb-1">Location</div>
                    <div className="text-nexus-white">
                      New York • Remote worldwide
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick stats */}
              <div className="mt-12 pt-8 border-t border-white/10">
                <div className="grid grid-cols-3 gap-6">
                  <div>
                    <div className="font-display text-2xl lg:text-3xl text-nexus-coral">
                      24h
                    </div>
                    <div className="text-sm text-nexus-gray">Avg. Response</div>
                  </div>
                  <div>
                    <div className="font-display text-2xl lg:text-3xl text-nexus-coral">
                      98%
                    </div>
                    <div className="text-sm text-nexus-gray">Client Satisfaction</div>
                  </div>
                  <div>
                    <div className="font-display text-2xl lg:text-3xl text-nexus-coral">
                      150+
                    </div>
                    <div className="text-sm text-nexus-gray">Projects Delivered</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right column - Form */}
            <div className="contact-form">
              <div className="glass-card p-8 lg:p-10">
                {isSubmitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-nexus-coral/20 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-8 h-8 text-nexus-coral" />
                    </div>
                    <h3 className="font-display text-2xl text-nexus-white mb-3">
                      Message Sent!
                    </h3>
                    <p className="text-nexus-gray">
                      We'll get back to you within 2 business days.
                    </p>
                  </div>
                ) : (
                  <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm text-nexus-gray mb-2">
                          Name
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="John Doe"
                          required
                          className="w-full"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-nexus-gray mb-2">
                          Email
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@company.com"
                          required
                          className="w-full"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm text-nexus-gray mb-2">
                          Company
                        </label>
                        <input
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder="Your company"
                          className="w-full"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-nexus-gray mb-2">
                          Budget Range
                        </label>
                        <select
                          name="budget"
                          value={formData.budget}
                          onChange={handleChange}
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-nexus-coral/50"
                        >
                          <option value="" className="bg-nexus-black">
                            Select budget
                          </option>
                          {budgetRanges.map((range) => (
                            <option key={range} value={range} className="bg-nexus-black">
                              {range}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm text-nexus-gray mb-2">
                        Message
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your project..."
                        rows={5}
                        required
                        className="w-full resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn-primary w-full flex items-center justify-center gap-2 py-4"
                    >
                      Send inquiry
                      <Send className="w-5 h-5" />
                    </button>

                    <p className="text-center text-nexus-gray text-sm">
                      Prefer email?{' '}
                      <a
                        href="mailto:hello@nexusmarketing.studio"
                        className="text-nexus-coral hover:underline inline-flex items-center gap-1"
                      >
                        Send us a message
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
