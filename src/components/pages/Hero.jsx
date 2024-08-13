// components/Hero.jsx
const Hero = () => {
    return (
        <section id="hero">
            <div className="hero-content about">
                <h2>hello world</h2>
                <p className="text">
                    Ma&apos;Sum Abdul-Wadud is a web developer with a BA in Interactive Multimedia from TCNJ. Specializing in React,
                    he has also worked with Ruby on Rails and frontend libraries such as Bootstrap and Tailwind CSS. He&apos;s collaborated
                    with the Trenton Free Public Library and Trent House Association. Beyond web development, his interests include AI,
                    computer graphics, and VR. He enjoys family, friends, and specialty coffee.
                </p>
            </div>
            <div className="hero-content profile">
                <img className="image" id="profile" src="/img/avatar.png"></img>
            </div>
        </section>
    )
}

export default Hero;