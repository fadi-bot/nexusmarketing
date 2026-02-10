import { ArrowUpRight, Linkedin, Twitter, Instagram, Youtube } from 'lucide-react';

const footerLinks = {
  services: [
    { label: 'SEO', href: '#services' },
    { label: 'Content Marketing', href: '#services' },
    { label: 'Paid Media', href: '#services' },
    { label: 'Branding', href: '#services' },
    { label: 'Analytics', href: '#services' },
  ],
  company: [
    { label: 'About Us', href: '#team' },
    { label: 'Case Studies', href: '#case-studies' },
    { label: 'Careers', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Contact', href: '#contact' },
  ],
  resources: [
    { label: 'Marketing Guides', href: '#' },
    { label: 'ROI Calculator', href: '#' },
    { label: 'Free Audit', href: '#' },
    { label: 'Webinars', href: '#' },
    { label: 'Newsletter', href: '#' },
  ],
};

const socialLinks = [
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Youtube, href: '#', label: 'YouTube' },
];

const Footer = () => {
  const scrollToSection = (href: string) => {
    if (href === '#') return;
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-nexus-black border-t border-white/5">
      {/* Main footer */}
      <div className="px-6 lg:px-12 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Brand column */}
            <div className="col-span-2 md:col-span-4 lg:col-span-2">
              <a
                href="#"
                className="font-display text-2xl text-nexus-white tracking-tight hover:text-nexus-coral transition-colors inline-block mb-6"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                NEXUS
              </a>
              <p className="text-nexus-gray text-sm leading-relaxed mb-6 max-w-sm">
                Creative campaigns that move people. Strategy, creative, and paid media—built for modern teams.
              </p>
              
              {/* Social links */}
              <div className="flex gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-nexus-gray hover:bg-nexus-coral hover:text-nexus-black transition-all duration-300"
                      aria-label={social.label}
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-mono text-xs tracking-[0.14em] text-nexus-coral uppercase mb-4">
                Services
              </h4>
              <ul className="space-y-3">
                {footerLinks.services.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-nexus-gray text-sm hover:text-nexus-white transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-mono text-xs tracking-[0.14em] text-nexus-coral uppercase mb-4">
                Company
              </h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-nexus-gray text-sm hover:text-nexus-white transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="font-mono text-xs tracking-[0.14em] text-nexus-coral uppercase mb-4">
                Resources
              </h4>
              <ul className="space-y-3">
                {footerLinks.resources.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-nexus-gray text-sm hover:text-nexus-white transition-colors flex items-center gap-1"
                    >
                      {link.label}
                      {link.href === '#' && (
                        <ArrowUpRight className="w-3 h-3" />
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 px-6 lg:px-12 py-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-nexus-gray text-sm">
            © {new Date().getFullYear()} Nexus Marketing. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <button className="text-nexus-gray text-sm hover:text-nexus-white transition-colors">
              Privacy Policy
            </button>
            <button className="text-nexus-gray text-sm hover:text-nexus-white transition-colors">
              Terms of Service
            </button>
            <button className="text-nexus-gray text-sm hover:text-nexus-white transition-colors">
              Cookie Settings
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
