import "./App.css";
import { useState } from "react";
import ProjectModal from "./components/ProjectModal";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import ProjectCard from "./components/ProjectCard";
import RocketIntro from "./components/RocketIntro";

function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const [introVisible, setIntroVisible] = useState(true);
  const projects = [
    {
      title: "Youtube Vlogs",
      category: "Youtube Vlogs",
      image: "https://images.unsplash.com/photo-1485846234645-a62644f84728",
      year: "2026",
      videos: [
        { title: "Vlog #1 — City Days",      src: "/videos/sample.mp4", thumb: "https://images.unsplash.com/photo-1485846234645-a62644f84728" },
        { title: "Vlog #2 — Morning Routine", src: "/videos/sample.mp4", thumb: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4" },
        { title: "Vlog #3 — Weekend Trip",   src: "/videos/sample.mp4", thumb: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800" },
      ],
    },
    {
      title: "Travel Film",
      category: "Travel Film",
      image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4",
      year: "2026",
      videos: [
        { title: "Bali — Golden Hour",   src: "/videos/sample.mp4", thumb: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4" },
        { title: "Japan — Cherry Blossom", src: "/videos/sample.mp4", thumb: "https://images.unsplash.com/photo-1528360983277-13d401cdc186" },
        { title: "Iceland — Northern Lights", src: "/videos/sample.mp4", thumb: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7" },
      ],
    },
    {
      title: "Cinematic Shots",
      category: "Cinematic Shots",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab",
      year: "2026",
      videos: [
        { title: "Urban Geometry",    src: "/videos/sample.mp4", thumb: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab" },
        { title: "Slow Motion Rain",  src: "/videos/sample.mp4", thumb: "https://images.unsplash.com/photo-1501999635878-71cb5379c2d8" },
        { title: "Golden Fields",     src: "/videos/sample.mp4", thumb: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429" },
      ],
    },
  ];
   const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter(
          (project) =>
            project.category === selectedCategory
        );

  return (
    <div>
      {introVisible && <RocketIntro onDone={() => setIntroVisible(false)} />}
      <Navbar />

      <Hero />
      <About />
      <Skills />

      <div id="work" className="filters">
        {["All", "Youtube Vlogs", "Cinematic Shots", "Travel Film"].map((cat) => (
          <button
            key={cat}
            className={selectedCategory === cat ? "active" : ""}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="projects">
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.title}
            project={project}
            onClick={() => setSelectedProject(project)}
          />
        ))}
      </div>

      <Contact />

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

      <Footer />
    </div>
  );
}

export default App;
