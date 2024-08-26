// components/Hero.jsx
const Hero = () => {
    return (
        <>
            <div className="hero-content about">
                <h1>Hello world!</h1>
                <p className="text">
                    My name is Ma&apos;Sum (hence Mas devs). I am a frontend developer specializing in React.
                </p>
            </div>
            <div className="hero-content profile">
                <img className="image" id="profile" src="/img/avatar.png"></img>
            </div>
        </>
    )
}

export default Hero;