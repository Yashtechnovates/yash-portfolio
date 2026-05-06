import { CheckCircle2, Code2, Database, Globe, Layers } from 'lucide-react';

const techStack = [
  { icon: Code2, label: 'Frontend', items: ['React', 'Angular', 'HTML/CSS', 'TypeScript', 'SASS', 'JavaScript'] },
  { icon: Database, label: 'Backend', items: ['Node.js', 'Express.js', 'MongoDB', 'REST APIs'] },
  { icon: Layers, label: 'Full Stack', items: ['MEAN Stack', 'MERN Stack', 'JWT Auth', 'Git & GitHub'] },
  { icon: Globe, label: 'Deployment', items: ['Vercel', 'Netlify', 'Render', 'MongoDB Atlas'] },
];

const focuses = [
  'Business Websites',
  'Landing Pages',
  'Portfolio Websites',
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">Who We Are</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mt-3 mb-4">
            About Me
          </h2>
          <div className="w-16 h-1 bg-blue-600 rounded-full mx-auto" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image + card */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-2xl">
              <img
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Team at work"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/60 to-transparent" />
            </div>

            {/* Floating stat card */}
            {/* <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Code2 className="w-7 h-7 text-white" />
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-gray-900">3.5+</div>
                  <div className="text-sm text-gray-500">Years of Experience</div>
                </div>
              </div>
            </div> */}
          </div>

          {/* Right: Content */}
          <div>
            <div className="inline-flex items-center bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 text-base font-semibold px-5 py-2.5 rounded-full mb-6 shadow-sm">
              Yash Technovates
            </div>

            <p className="text-gray-600 leading-relaxed mb-6">
              We are a team of skilled and experienced web developers specializing in
              building modern, responsive, and high-performance websites.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Our expertise includes frontend technologies such as <strong className="text-gray-900">Angular, React, HTML, CSS, SASS, TypeScript,</strong> and{' '}
              <strong className="text-gray-900">JavaScript</strong>, along with backend and database technologies like{' '}
              <strong className="text-gray-900">Node.js</strong> and <strong className="text-gray-900">MongoDB</strong>.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              We develop scalable full-stack applications using <strong className="text-gray-900">MEAN</strong> and{' '}
              <strong className="text-gray-900">MERN</strong> stacks to deliver complete, end-to-end web solutions.
            </p>

            {/* Focus areas */}
            <div className="mb-8">
              <p className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-3">We Focus On</p>
              <div className="flex flex-wrap gap-3">
                {focuses.map((f) => (
                  <div key={f} className="flex items-center gap-2 bg-gray-50 border border-gray-200 text-gray-700 text-sm px-4 py-2 rounded-full">
                    <CheckCircle2 className="w-4 h-4 text-blue-600" />
                    {f}
                  </div>
                ))}
              </div>
            </div>

            <p className="text-gray-600 italic border-l-4 border-blue-600 pl-4">
              Our goal is simple — create websites that help businesses grow, attract customers, and build a strong online presence.
            </p>
          </div>
        </div>

        {/* Tech Stack Grid */}
        <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {techStack.map(({ icon: Icon, label, items }) => (
            <div key={label} className="bg-[rgb(217,229,242)] rounded-2xl p-6 border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center mb-4">
                <Icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-3">{label}</h3>
              <ul className="space-y-1">
                {items.map((item) => (
                  <li key={item} className="text-sm text-gray-500 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
