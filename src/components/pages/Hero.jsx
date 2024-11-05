// components/Hero.jsx
import Resume from "../resume/Resume";
const Hero = () => {
    return (
        <>
            <div className="hero-content about">
                <h1>Hello world!</h1>
                <p className="text subheading">
                    My name is Ma&apos;Sum (hence Mas Devs). I am an <a href="https://www.instagram.com/dct_tcnj/p/C6cREgluxB8/" className="ext-link" target="_blank">award-winning</a> frontend developer specializing in React.
                </p>
                <div className="resume-button"><Resume/></div>
            </div>
            <div className="hero-content profile">
                <img className="image" id="profile" src="/img/avatar.png"></img>
            </div>
        </>
    )
}

export default Hero;