import ProjectCard from './ProjectCard';

const projects = [
  {
    name: 'Restaurant Website',
    description:
      'Designed a modern restaurant website with menu, contact form, and location integration to improve customer reach.',
    features: ['Menu Display', 'Contact Form', 'Google Map Integration'],
    tech: ['HTML', 'CSS', 'JavaScript'],
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
    tag: 'Restaurant',
  },
  {
    name: 'Fitness Gym Website',
    description:
      'Built a high-converting landing page for a gym to attract more memberships and showcase transformation stories.',
    features: ['Membership Plans', 'Transformation Section', 'CTA Buttons'],
    tech: ['React'],
    image: 'https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?auto=compress&cs=tinysrgb&w=800',
    tag: 'Fitness',
  },
  {
    name: 'Business Website',
    description:
      'Created a professional business website to establish online presence and build credibility for the brand.',
    features: ['Services Section', 'About Page', 'Contact Form'],
    tech: ['Angular'],
    image: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=800',
    tag: 'Business',
  },
  {
    name: 'Personal Portfolio Website',
    description:
      'Developed a clean and modern portfolio website to showcase skills, projects, and attract professional opportunities.',
    features: ['Project Showcase', 'Skills Section', 'Contact Integration'],
    tech: ['React', 'Angular'],
    image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
    tag: 'Portfolio',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">Our Work</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mt-3 mb-4">
            Our Projects
          </h2>
          <div className="w-16 h-1 bg-blue-600 rounded-full mx-auto mb-6" />
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Real-world projects focused on business needs
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.name} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
