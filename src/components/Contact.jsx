import { FaGithub, FaLinkedin, FaPhone, FaEnvelope } from "react-icons/fa";
export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-heading">
        <h1>Get In Touch</h1>
        <p>LET'S CONNECT</p>
      </div>
      <div className="contact-details">
        <p>
          Open to entry-level Software Developer or Full Stack Developer
          opportunities. Let's build something great together.
        </p>
        <div className="links">
          <a href="mailto:yassineali508@gmail.com">
            <FaEnvelope size={28} color="#A78BFA" />
            <p>yassineali508@gmail.com</p>
          </a>
          <a
            href="https://github.com/aliysn161"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub size={28} color="#A78BFA" />
            <p>GitHub</p>
          </a>
          <a
            href="https://linkedin.com/in/ali-yassine-534637397"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin size={28} color="#A78BFA" />
            <p>LinkedIn</p>
          </a>
          <a href="tel: +96176878464">
            <FaPhone size={28} color="#A78BFA" />
            <p>+961 76 878 464</p>
          </a>
        </div>
      </div>
    </section>
  );
}
