import { NavLink } from "react-router-dom";
import { technologies, tools } from "../data/db";
import Technology from "../components/Technology/Technology";

export default function IndexPage() {
  return (
      <>
        <section className="bg-white">
              <div className="imagen-perfil">
                  <img src="img/Copia de Abstract Profile Photo Instagram Post.jpg" alt="Foto de perfil de Edgar"/>
              </div>
              <div className="hero-body">
                  <h2>Hello, I am Edgar</h2>
                  <p>Sofware Developer Front-End</p>
                  <div className="buttons">
                     <NavLink to={"/projects"}><button className="blue-button">See projects</button></NavLink> 
                      {/* <a href="assets/files/CV Frontend Developer.pdf" download="Edgar-CV.pdf" className="white-button">Download CV</a> */}
                  </div>
              </div>
        </section>
        <section id="tools-technologies">
              <div className ="technologies-container">
                  {technologies.map(technology => 
                    <Technology key={technology} technology={technology}/>
                )}
              </div>
              <div className ="tools-section">
                  {/* <h4>Tools</h4> */}
                  <div className ="tools-icons">
                      {tools.map(tool => <Technology key={tool} technology={tool}/>)}
                  </div>
              </div>
        </section>
    </>
  )
}
