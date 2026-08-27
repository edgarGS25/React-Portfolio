import Certification from "../../components/Certification/Certification";
import { certifications } from "../../data/db";

export default function AboutMe() {
 return (
   <section id="about-me" className="mb-5 w-full px-6">
     <div className="text-container">
       <h4 className="mb-5 text-3xl font-bold text-zinc-900 md:text-4xl">About me</h4>
       <p className="mb-5 text-base text-zinc-700 md:text-lg">
         I have studied Software Development since last year, for about 8 months. In this time I
         have learned to programming with JavaScript and how to use HTML and CSS by the styles.
         Then I have learned how to use React to build dynamic apps and Tailwind CSS; a framework
         for CSS. I also have learned how to use Axios and other traditional methods like Fetch
         API to connect my apps to an API. Then that I practiced building some front-end projects, I
         began to learn about back-end development. I have learned how to build a REST API with
         Node.js and Express. I used VS Code for work in this, Git and GitHub for control versions
         and save my work. In my opinion, Software Developing is very interesting, and it has many
         things to learn.
       </p>
     </div>

     <div className="flex w-full flex-col flex-wrap items-center gap-8 md:flex-row md:justify-center">
       {certifications.map((certification) => (
         <Certification key={certification.name} certification={certification} />
       ))}
     </div>
   </section>
 );
}
