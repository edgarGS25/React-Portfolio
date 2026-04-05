import ProjectCard from "../../components/ProjectCard/ProjectCard";
import "./Projects.css"
import { projects } from "../../data/db";

export default function Projects() {
  return (
    <section id="projects">
        <h3>My projects</h3>
        <div className="projects-cards-container">
          {projects.map((project) => (
            <ProjectCard 
              key = {project.id}
              project = {project}
            />
          ))}
        </div>
    </section>
  )
}
