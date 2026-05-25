import Hero from './components/Hero';
import Projects from './components/Projects';
import GitHubCommits from './components/GitHubCommits';
import Carousel from './components/Carousel';
import CVSection from './components/CVSection';
import './App.css';

function App() {
  return (
    <div className="app">
      <Hero />
      <Projects />
      <GitHubCommits />
      <Carousel />
      <CVSection />
    </div>
  );
}

export default App;