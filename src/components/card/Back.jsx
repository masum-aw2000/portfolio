const Back = () => {
    return (
        <div className="identification-card-back">
            <div className="id-header-back">
                <h3>ABOUT</h3>
            </div>
            <div className="id-body-back">
                <p className="id-text-back">
                    Ma&apos;Sum Abdul-Wadud is a web developer with a BA in Interactive Multimedia from TCNJ. Specializing in React, 
                    he has also worked with Ruby on Rails and frontend libraries such as Bootstrap and Tailwind CSS. He&apos;s collaborated 
                    with the Trenton Free Public Library and Trent House Association. Beyond web development, his interests include AI, 
                    computer graphics, and VR. He enjoys family, friends, and specialty coffee.
                </p>
                <p className="id-text-back" id="prompt">
                    Check out his Github and LinkedIn profiles below!
                </p>
            </div>
            <div className="id-footer">
                <i className="fa-brands fa-github"></i>
                <i className="fa-brands fa-linkedin"></i>
            </div>
        </div>
    );
};

export default Back;
