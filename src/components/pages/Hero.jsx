// components/Hero.jsx
import Button from "../card/Button";


const Hero = () => {
    return(
            <div className="hero-content" id="blurb">
                <h1>Hey, I&apos;m Mas</h1>
                <p id="hero-text">I am a passionate frontend developer  driven by love and appreciation for creating modern and innovative online experiences.</p>
                <Button className="hero-btn" text="Resume"/>
                <div className="links">
                    <i className="fa-brands fa-github"></i>
                    <i className="fa-brands fa-linkedin"></i>
                </div>
            </div>
    )
}

export default Hero;