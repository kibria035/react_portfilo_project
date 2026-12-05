import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import {Skills}  from '/src/components/SkillCard/Skills.jsx';
import WorkExperience from './components/WorkExperience/WorkExperience'
import NavbarTop from "./components/NavbarTop/NavbarTop";
import NavHeader from "./components/NavbarTop/NavHeader";
import ContactMe from "./components/ContactMe/ContactMe";
import HeroSection from "./components/HeroSection/HeroSection";
import ServicesApp from "./components/ServicesApp/ServicesApp";
import About from "./components/about/About";
import PortfolioApp from "./components/PortfolioApp/PortfolioApp";
import Experience from "./components/Experience/Experience";
import Footer from "./components/Footer/Footer";
import ContactUs from "./components/ContactUs/ContactUs";
import Testimonial from "./components/Testimonial/Testimonial";
import WorkApp from "./components/WorkApp/WorkApp";



function App() {
  return (
   <>
    <NavHeader/>
    <HeroSection/>
    <About/>
    <Skills/>
    <WorkExperience/>
    <ServicesApp/>
    <Experience/>
    <ContactUs/>
    <PortfolioApp/>
    <Testimonial/>
    <ContactMe/>
    <WorkApp/>
    <Footer/>

   </>
  );
}

export default App;