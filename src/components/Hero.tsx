import { ArrowRight, Eye, CheckCircle2 } from 'lucide-react';

const highlights = [
  'Custom Brand Aesthetics',
  'Intuitive UI/UX',
  'Scalable Solutions'
];

export default function Hero() {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* 🏢 Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1555066931-4365d14bab8c')",
        }}
      />

      {/* 🌫️ Dark overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70" />

      {/* ✨ subtle animated glow */}
      <div className="absolute inset-0 opacity-20 animate-pulse bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.4),transparent)]" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">

        {/* 💎 Badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-medium px-5 py-2 rounded-full mb-8">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-soft-blink" />
          Available for Projects
        </div>

        {/* ✨ Animated Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6 animate-fadeInUp">
          Build Modern{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-cyan-400">
            IT Solutions
          </span>
          <br />
          that Grow your Business
        </h1>

        {/* ✍️ Subtitle animation */}
        <p className="text-lg sm:text-xl text-orange-300 max-w-2xl mx-auto mb-10 leading-relaxed animate-fadeInUp delay-150">
          We design and develop high-performance, responsive websites that help
          businesses scale online with modern technologies
        </p>

        {/* ✅ Highlights */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-12 animate-fadeInUp delay-300">
          {highlights.map((h) => (
            <div
              key={h}
              className="flex items-center gap-2 text-[17px] text-[rgb(236,234,220)]"
            >
              <CheckCircle2 className="w-4 h-4 text-blue-400" />
              <span>{h}</span>
            </div>
          ))}
        </div>

        {/* 🚀 CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fadeInUp delay-500">

          <button
            onClick={() => scrollTo('#contact')}
            className="group flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-4 rounded-full text-base transition-all duration-300 shadow-lg hover:-translate-y-1"
          >
            Get Your Website
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => scrollTo('#projects')}
            className="group flex items-center gap-2 bg-orange-400 hover:bg-orange-500 text-white font-semibold px-8 py-4 rounded-full text-base transition-all duration-300 hover:-translate-y-1"
          >
            <Eye className="w-4 h-4" />
            View My Work
          </button>
        </div>
      </div>
    </section>
  );
}