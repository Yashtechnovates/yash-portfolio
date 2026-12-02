import { Code2, Mail, Phone, Github, Linkedin, Twitter, Instagram } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

const services = [
  'Basic Website',
  'Business Website',
  'Web Application',
  'Landing Page',
  'Portfolio Website',
];
const LOCATIONS = ["Pattabiram,Chennai", "B5 Road,Elise Nagar,Madurai"];
export default function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              {/* <Code2 className="w-7 h-7 text-blue-500" /> */}
              <span className="text-xl font-bold text-white">
                Yash<span className="text-blue-500">Technovates</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              AI/ML • Data Science • MERN/MEAN • Cybersecurity • Cloud & DevOps.
            </p>
            <div className="flex gap-3">
              {[Instagram, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href={
                    i === 0
                      ? "https://www.instagram.com/yash_technovates/?hl=en"
                      : "https://www.linkedin.com/company/yash-technovates/"
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={i === 0 ? "Instagram" : "LinkedIn"}
                  className="w-9 h-9 bg-gray-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4 text-gray-400 hover:text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-sm hover:text-blue-400 transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Our Locations</h4>
            {LOCATIONS.map((c) => (
              <p key={c}><a href={`https://www.google.com/maps/search/?api=1&query=AASHIK+TECH+${c}`} target="_blank" rel="noreferrer">📍 {c}, Tamil Nadu</a></p>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Contact</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:yashtechnovates@gmail.com"
                  className="flex items-center gap-3 text-sm hover:text-blue-400 transition-colors"
                >
                  <Mail className="w-4 h-4 text-blue-500 flex-shrink-0" />
                  yashtechnovates@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/919363020397"
                  className="flex items-center gap-3 text-sm hover:text-green-400 transition-colors"
                >
                  <Phone className="w-4 h-4 text-green-500 flex-shrink-0" />
                  +91 9363020397
                </a>
              </li>
            </ul>

            <button
              onClick={() => scrollTo('#contact')}
              className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm py-3 rounded-xl transition-colors"
            >
              Get Free Quote
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} YashTechnovates. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            Available for new projects
          </div>
        </div>
      </div>
    </footer>
  );
}
