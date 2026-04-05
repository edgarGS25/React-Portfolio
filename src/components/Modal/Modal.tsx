import { Description, Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react'
import { useAPPStore } from '../../stores/store'
import "./Modal.css"
import { projects } from '../../data/db'

export default function Modal() {
    const modal = useAPPStore(state => state.modal)
    const closeModal = useAPPStore(state => state.closeModal)
    const projectSelected = useAPPStore(state => state.projectSelected)

    const projectClicked = projects.find(project => project.id === projectSelected)

    return (
        <>
            <Dialog open={modal} onClose={closeModal} className="modal-container">
                <DialogBackdrop transition className="dialogBackdrop" />
                    <div className="project-container">
                        <div className='project-text-container'>
                            <DialogPanel
                                transition
                                className="dialogPanel"
                            >
                                <DialogTitle className="dialogTitle">{projectClicked?.name}</DialogTitle>
                                <div className="project-description-container">
                                    {projectClicked?.description.map(paragraph => 
                                        <Description className="project-description" key={paragraph}> 
                                            {paragraph}
                                        </Description>
                                    )
                                }
                                
                                </div>
                                
                                <div className="tecnologías-container">
                                    <h2>Technologies Used</h2>
                                    <ul className="tecnologías-ul">
                                        {projectClicked?.technologies.map(technology => 
                                            <li className='technology' key={technology}>{technology}</li>
                                        )}
                                    </ul>
                                </div>
                                {/* <div className='project-images-container'>
                                        {projectClicked?.images.map(image => 
                                            <img src={image} alt="Image of the project" key={image}/>
                                        )}
                                </div> */}
                                <h2 className="links-title">Links</h2>
                                <div className="links-container">
                                    <p>
                                        <a href={projectClicked?.repository} className="gitHub-link">
                                            <img src="icons/github.svg" alt="Github Icon" />
                                            Repository
                                        </a>
                                    </p>
                                    <p>
                                        <a href={projectClicked?.live_demo} className="live-demo-link">
                                            <img src="icons/web-page-svgrepo-com.svg" alt="Github Icon" />
                                            Live-Demo
                                        </a>
                                    </p>
                                </div>
                                <div className="buttons-container">
                                    <button onClick={closeModal}>Close</button>
                                </div>
                            </DialogPanel>
                        </div>
                    </div>
            </Dialog>
        </>
    )
}
