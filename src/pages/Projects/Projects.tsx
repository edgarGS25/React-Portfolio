import ProjectCard from "../../components/ProjectCard/ProjectCard";
import { projects } from "../../data/db";

export default function Projects() {
 return (
   <section id="projects" className="mb-5 w-full px-6">
     <h3 className="text-3xl font-bold text-zinc-900 md:text-4xl">My projects</h3>
     <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
       {projects.map((project) => (
         <ProjectCard key={project.id} project={project} />
       ))}
     </div>
   </section>
 );
}
