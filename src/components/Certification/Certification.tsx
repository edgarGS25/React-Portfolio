import type { Certification } from "../../data/db"
import "./Certification.css"

type CertificationProps = {
  certification: Certification
}

export default function Certification({certification} : CertificationProps) {
  return (
    <>
      <a href={certification.link}className="certification">
        <img src={`icons/${certification.site}.svg`} alt="Certification image or icon"/>
        <h2>{certification.name}</h2>
      </a>
    </>
  )
}
