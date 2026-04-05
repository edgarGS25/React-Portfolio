// import { NavLink } from "react-router-dom"

import type { Project } from "../../data/db"
import { useAPPStore } from "../../stores/store"
import "./ProjectCard.css"

type ProjectCardProps = {
  project: Project
}

export default function ProjectCard({project} : ProjectCardProps) {
    const openModal = useAPPStore(state => state.openModal)
    return (
      <div className="card-proyecto">
          <img src={project.image} alt="imagen de proyecto"/>
            <div className="card-body">
              <h4>{project.name}</h4>
              <p>
                {project.summary}
              </p>
              <div className="tecnologías-container">
                <ul className="tecnologías-ul">
                  {project.technologies.map(technology => 
                  <li className='technology' key={technology}>{technology}</li>
                  )}
                </ul>
              </div>
              <button 
                className="show-more-button"
                onClick={() => {openModal(project.id)}}
                >Show more</button>
              {/* <NavLink to={"/project"} className="ver-mas-button">Show more</NavLink> */}
          </div>
      </div>
    )
}
