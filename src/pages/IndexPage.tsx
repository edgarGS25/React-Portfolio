import { NavLink } from "react-router-dom";
import { technologies, tools } from "../data/db";
import Technology from "../components/Technology/Technology";

export default function IndexPage() {
 return (
   <>
     <section className="w-full px-6 md:flex md:items-center md:justify-center md:gap-20">
       <div className="mx-auto mb-12 h-[250px] w-[250px] overflow-hidden rounded-full border border-slate-200 shadow-lg md:mx-0 md:mb-0">
         <img
           src="img/Copia de Abstract Profile Photo Instagram Post.jpg"
           alt="Foto de perfil de Edgar"
           className="h-full w-full object-cover"
         />
       </div>

       <div className="w-full max-w-[30rem] text-center md:text-left">
         <h2 className="text-4xl font-bold text-zinc-900 md:text-6xl">Hello, I am Edgar</h2>
         <p className="mt-4 text-xl text-zinc-600 md:text-2xl">Software Developer Front-End</p>
         <div className="mt-6 flex justify-center gap-5 md:justify-start">
           <NavLink
             to="/projects"
             className="inline-flex h-[60px] min-w-[120px] items-center justify-center rounded-xl border border-sky-600 bg-sky-600 px-6 text-base font-semibold text-white transition hover:bg-sky-700"
           >
             See projects
           </NavLink>
         </div>
       </div>
     </section>

     <section id="tools-technologies" className="mb-5 flex w-full flex-col items-center px-6">
       <div className="flex flex-wrap justify-center gap-8">
         {technologies.map((technology) => (
           <Technology key={technology} technology={technology} className="h-14 w-14 md:h-16 md:w-16" />
         ))}
       </div>

       <div className="mt-5">
         <div className="flex flex-wrap justify-center gap-8">
           {tools.map((tool) => (
             <Technology key={tool} technology={tool} className="h-14 w-14 md:h-16 md:w-16" />
           ))}
         </div>
       </div>
     </section>
   </>
 );
}
