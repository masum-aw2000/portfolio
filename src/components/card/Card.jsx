/* eslint-disable react/prop-types */
// components/card/Card.jsx
import {useRef, useEffect} from 'react';
import Button from "./Button";

const Card = ({ cardTitle, cardDescription, imgURL, link, tags }) => {
    const cardRef = useRef(null);

    useEffect(() => {
        const card = cardRef.current;

        const handleMouseMove = (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        };

        const handleMouseLeave = () => {
            card.style.setProperty('--mouse-x', '50%');
            card.style.setProperty('--mouse-y', '50%');
        };

        card.addEventListener('mousemove', handleMouseMove);
        card.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            card.removeEventListener('mousemove', handleMouseMove);
            card.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, []);


    return (
        <div className="card-container" ref={cardRef}>
            <div className="card-desc">
                <div className="card-title">{cardTitle}</div>
                <div className="card-body">{cardDescription}</div>
                
                {/* Tags Section */}
                <div className="tag-container">
                    {tags.map((tag, index) => (
                        <span key={index} className="card-tag">{tag}</span>
                    ))}
                </div>
                
                <Button link={link} type="card-btn" text="View" />
            </div>
            <div className="card-img"><img src={imgURL} alt={cardTitle} /></div>
        </div>
    );
};

export default Card;