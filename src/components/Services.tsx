import { CheckCircle2, ArrowRight, Star, Zap, Trophy } from 'lucide-react';

const services = [
  {
    icon: Zap,
    badge: 'Starter',
    title: 'Basic Website',
    price: '₹15,000',
    description: 'Perfect for individuals and small businesses launching online.',
    features: [
      '3 Pages (Home, About, Contact)',
      'Mobile Responsive Design',
      'Clean & Modern UI',
      'Contact Form Integration',
      'Delivery in 3–5 Days',
    ],
    bestFor: 'Small businesses or individuals starting online',
    color: 'from-gray-600 to-gray-800',
    accent: 'bg-gray-100 text-gray-700',
    highlight: false,
  },
  {
    icon: Star,
    badge: 'Popular',
    title: 'Business Website',
    price: '₹20,000',
    description: 'For growing businesses that need a strong online presence.',
    features: [
      '5–7 Pages Website',
      'Custom UI Design',
      'SEO-Friendly Structure',
      'Fast Loading Performance',
      'WhatsApp & Contact Integration',
    ],
    bestFor: 'Growing businesses that need strong online presence',
    color: 'from-blue-600 to-blue-800',
    accent: 'bg-blue-600 text-white',
    highlight: true,
  },
  {
    icon: Trophy,
    badge: 'Enterprise',
    title: 'Advanced Website / Web App',
    price: '₹25,000',
    description: 'Custom-built solutions for startups with specific requirements.',
    features: [
      'Fully Custom Design',
      'Dynamic Features (Forms, Dashboard, etc.)',
      'API Integration',
      'High Performance & Optimization',
      'Scalable Architecture',
    ],
    bestFor: 'Startups and businesses with custom requirements',
    color: 'from-cyan-600 to-blue-700',
    accent: 'bg-cyan-100 text-cyan-800',
    highlight: false,
  },
];

const whyUs = [
  'Experienced Development Team',
  'Fast & Reliable Delivery',
  'Affordable Pricing',
  'Modern Technologies (MEAN & MERN)',
  'Ongoing Support Available',
];

export default function Services() {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">Pricing</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mt-3 mb-4">
            Our Services
          </h2>
          <div className="w-16 h-1 bg-blue-600 rounded-full mx-auto mb-6" />
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Professional website development solutions tailored for your business needs
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {services.map(({ icon: Icon, badge, title, price, description, features, bestFor, color, accent, highlight }) => (
            <div
              key={title}
              className={`relative rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-2 ${
                highlight
                  ? 'shadow-2xl shadow-blue-200 ring-2 ring-blue-600'
                  : 'shadow-md hover:shadow-xl border border-gray-100'
              }`}
            >
              {highlight && (
                <div className="absolute top-0 left-0 right-0 bg-blue-600 text-white text-xs font-bold text-center py-1.5 tracking-widest uppercase">
                  Most Popular
                </div>
              )}

              {/* Card header */}
              <div className={`bg-gradient-to-br ${color} p-8 ${highlight ? 'pt-10' : ''}`}>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${highlight ? 'bg-white/20' : 'bg-white/10'}`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className={`inline-flex text-xs font-semibold px-3 py-1 rounded-full mb-3 ${accent}`}>
                  {badge}
                </div>
                <h3 className="text-white font-bold text-xl mb-2">{title}</h3>
                <div className="text-3xl font-extrabold text-white mb-2">{price}</div>
                <p className="text-white/70 text-sm leading-relaxed">{description}</p>
              </div>

              {/* Features */}
              <div className="bg-white p-8 flex-1 flex flex-col">
                <ul className="space-y-3 flex-1">
                  {features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-6 border-t border-gray-100">
                  <p className="text-xs text-gray-400 mb-4">
                    <span className="font-semibold text-gray-600">Best for:</span> {bestFor}
                  </p>
                  <button
                    onClick={() => scrollTo('#contact')}
                    className={`w-full flex items-center justify-center gap-2 font-semibold py-3 rounded-xl transition-all duration-300 text-sm ${
                      highlight
                        ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-200'
                        : 'bg-gray-900 hover:bg-blue-600 text-white'
                    }`}
                  >
                    Get Started
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Why Choose Us */}
        <div className="bg-gradient-to-br from-gray-900 to-blue-950 rounded-3xl p-12 text-center">
          <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-2">Why Choose Us?</h3>
          <div className="w-12 h-1 bg-blue-500 rounded-full mx-auto mb-8" />
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            {whyUs.map((item) => (
              <div key={item} className="flex items-center gap-2 bg-white/10 border border-white/20 text-white text-sm px-5 py-2.5 rounded-full backdrop-blur-sm">
                <CheckCircle2 className="w-4 h-4 text-blue-400 flex-shrink-0" />
                {item}
              </div>
            ))}
          </div>
          <p className="text-gray-300 text-lg mb-8">Have a project in mind? Let's build something amazing</p>
          <button
            onClick={() => scrollTo('#contact')}
            className="group inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold px-10 py-4 rounded-full text-base transition-all duration-300 shadow-lg shadow-blue-700/40 hover:shadow-blue-500/40 hover:-translate-y-0.5"
          >
            Get Free Quote
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
