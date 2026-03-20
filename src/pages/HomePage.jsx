import HeroSection from "../components/HeroSection";
import About from "../components/About";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import Contact from '../components/Contact';

const HomePage = () => {
  return (
    <div>
        <HeroSection></HeroSection>
        <About></About>
        <Projects></Projects>
        <Skills></Skills>
        <Contact></Contact>
    </div>
  )
}

export default HomePage;