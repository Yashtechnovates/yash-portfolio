import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Contact from './components/Contact';
import Footer from './components/Footer';
import InternshipPrograms from './components/internshipprogram';

export default function App() {
  return (
    <div className="font-sans antialiased">
      <Navbar />
      <Hero />
      <About />
      {/* <Projects /> */}
      <Services />
      <InternshipPrograms/>
      <WhyChooseUs />
      <Contact />
      <Footer />
    </div>
  );
}
