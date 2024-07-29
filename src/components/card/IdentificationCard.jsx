import { useState } from 'react';
import Front from './Front';
import Back from './Back';

const IdentificationCard = () => {
    const [flipped, setFlipped] = useState(false);

    const handleClick = () => {
        setFlipped(!flipped);
    };

    return (
        <div className={`identification-card-container ${flipped ? 'flipped' : ''}`} onClick={handleClick}>
            <div className="identification-card">
                <Front />
                <Back />
            </div>
        </div>
    );
};

export default IdentificationCard;
