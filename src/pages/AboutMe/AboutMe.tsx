import Certification from "../../components/Certification/Certification"
import { certifications } from "../../data/db"
import "./AboutMe.css"

export default function AboutMe() {
  return (
    <section id="about-me">
      <div className ="text-container">
        <h4>About me</h4>
        <p>I have studied Software Development since last year, for about 8 months. In this time I have learned to programming with JavaScript and how to use HTML and CSS by the styles. Then I have learned how to use React to build dynamic apps and Tailwind CSS; a framework for CSS. I also have learned how to use Axios and other traditional methods like Fetch API to connect my apps to an API. Then that I practiced building some front-end projects, I began to learn about back-end development. I have learned how to build a REST API with Node.js and Express. I used VS Code for work in this, Git and GitHub for control versions and save my work. In my opinion, Software Developing is very interesting, and it has many things to learn.</p>
      </div>
      <div className="certifications-container">
          {certifications.map(certification => 
            <Certification 
              key={certification.name}
              certification = {certification}
            />
          )}
      </div>
    </section>
  )
}
