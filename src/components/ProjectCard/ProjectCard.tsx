import type { Project } from "../../data/db";
import { useAPPStore } from "../../stores/store";

type ProjectCardProps = {
 project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
 const openModal = useAPPStore((state) => state.openModal);

 return (
   <div className="relative h-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
     <img src={project.image} alt="imagen de proyecto" className="h-[280px] w-full object-cover" />

     <div className="flex min-h-[280px] flex-col gap-5 p-5 pb-20">
       <h4 className="text-2xl font-semibold text-zinc-900">{project.name}</h4>
       <p className="text-base text-zinc-600">{project.summary}</p>

       <div className="mb-5 flex flex-wrap gap-2">
         {project.technologies.map((technology) => (
           <span
             key={technology}
             className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
           >
             {technology}
           </span>
         ))}
       </div>

       <button
         type="button"
         className="absolute bottom-5 left-1/2 h-10 w-[136px] -translate-x-1/2 rounded-xl bg-sky-600 text-sm font-semibold text-white transition hover:bg-sky-700"
         onClick={() => {
           openModal(project.id);
         }}
       >
         Show more
       </button>
     </div>
   </div>
 );
}
