import { GraduationCap, Target, Tag, Lightbulb } from "lucide-react";
import profileImage from "../Images/PortfolioImage.jpeg";
export default function About() {
  return (
    <section className="about-me" id="about">
      <div className="texts">
        <h1>About me</h1>
        <p>Get to know me</p>
      </div>
      <div className="photo-details">
        <div className="about-image">
          <img src={profileImage} alt="Ali CS student" />
        </div>
        <div className="info">
          <h1>Who am I?</h1>
          <p>CS Student & Web Developer</p>
          <p>
            I'm a third-year Computer Science student at Lebanese University,
            passionate about web development. I enjoy bringing designs to life
            using code and continuously learning new technologies.
          </p>
        </div>
      </div>
      <h1 className="moreabout">A little more about me</h1>
      <div className="cards">
        <div className="card">
          <GraduationCap className="lucida" />
          <br />
          <br />
          <br />
          <span>Computer Science - Lebanese University</span>
        </div>
        <div className="card">
          <Target className="lucida" />
          <br />
          <br />
          <br />
          <span>Become a Full-stack Developer</span>
        </div>
        <div className="card">
          <Tag className="lucida" />
          <br />
          <br />
          <br />
          <span>Web Development</span>
        </div>
        <div className="card">
          <Lightbulb className="lucida" />
          <br />
          <br />
          <br />
          <span>Bringing designs to life using code</span>
        </div>
      </div>
    </section>
  );
}
