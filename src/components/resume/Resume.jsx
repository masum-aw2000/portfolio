// src/components/views/Resume.jsx
import Entry from "./Entry";

const Resume = () => {
    return (
        <div className="resume">
            <div className="resume-header">
                <div className="name">Ma&apos;Sum Abdul-Wadud</div>
                <div className="resume-links">
                    {/* insert resume link components here */}
                </div>
            </div>
            <div className="resume-body">
                {/* insert Entry components here */}

                {/* Education section */}
                <section id="education">
                    <Entry
                        entryTitle="Education"
                        entryLocation="The College of New Jersey"
                        entryYear="2024"
                        entryDescription="B.A Interactive Multimedia | Computer Science Minor"
                    />
                </section>

                {/* Experience Section */}
                <section id="experience">
                    <Entry 
                        entryTitle="Freelance"
                        entryLocation=""
                        entryYear="2022 - Current"
                    />
                    <section id="freelance">
                        <Entry 
                            entryTitle="Trent House Association"
                            entryLocation="Trenton, NJ"
                            entryYear="2023 - Current"
                            entryProject=""
                        />
                    </section>
                </section>
            </div>
        </div>
    );
};

export default Resume;