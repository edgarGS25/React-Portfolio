import Technology from "../../components/Technology/Technology"
import "./Contact.css"

export default function Contact() {
  return (
    <section id="contacto">
      <h4>Contact me</h4>
        <form action="https://formsubmit.co/1f63385106487de6637c43e15af8b210" method="POST" className="formulario-contacto">
          <div className="inputs-nombre-correo">
            <input type="text" id="name" name="name" placeholder="Name and Last Name" required/>

            <input type="email" id="email" name="email" placeholder="E-mail" required/>
          </div>

          <div className="input-mensaje">
            <textarea id="message" name="message" placeholder="Message" required></textarea>
            <button type="submit">Submit</button>
          </div>

                

        </form>
        <h4>My social media</h4>
        <div className="social-media-container">
          <a href="https://www.linkedin.com/in/edgar-garc%C3%ADa-a91898289/"><Technology technology="linkedin"/></a>
          <a href="https://github.com/edgarGS25"><Technology technology="github"/></a>
        </div>
    </section>
  )
}
