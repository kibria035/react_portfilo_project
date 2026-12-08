import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Skills } from '/src/components/SkillCard/Skills.jsx';
import WorkExperience from './components/WorkExperience/WorkExperience'
import NavHeader from "./components/NavbarTop/NavHeader";
import HeroSection from "./components/HeroSection/HeroSection";
import ServicesApp from "./components/ServicesApp/ServicesApp";
import About from "./components/about/About";
import Footer from "./components/Footer/Footer";
import ContactUs from "./components/ContactUs/ContactUs";




function App() {
  return (
    <>
      <NavHeader />
      <HeroSection />
      <About />
      <Skills />
      <WorkExperience />
      <ServicesApp />
      <ContactUs />
      <Footer />

    </>
  );
}

export default App;