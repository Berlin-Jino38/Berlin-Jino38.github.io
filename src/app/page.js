import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Experience from '../components/sections/Experience';
import ProfessionalProjects from '../components/sections/ProfessionalProjects';
import IndependentProject from '../components/sections/IndependentProject';
import Skills from '../components/sections/Skills';
import Contact from '../components/sections/Contact';
import PageInteractions from '../components/layout/PageInteractions';
import { profile } from '../data/profile';

export default function HomePage() {
  return (
    <div id="top" tabIndex={-1}>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        {!profile.resume.available && (
          <p id="resume-status" className="sr-only">
            The résumé is temporarily unavailable while it is under review.
          </p>
        )}
        <Hero />
        <About />
        <Experience />
        <ProfessionalProjects />
        <IndependentProject />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <PageInteractions />
    </div>
  );
}
