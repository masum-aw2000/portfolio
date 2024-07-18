// components/pages/Portfolio.jsx
import Card from "../card/Card";

const Portfolio = () => {
    return (
        <>
            {/* render project cards here */}
            <Card
                cardTitle="Dictionary App"
                cardDescription="This is a simple dictionary app using the free Dictionary API."
                imgURL='public/img/dictionary_app.JPG'
            />

            <Card
                cardTitle="Dictionary App"
                cardDescription="This is a simple dictionary app using the free Dictionary API."
                imgURL='public/img/dictionary_app.JPG'
            />

            <Card
                cardTitle="Dictionary App"
                cardDescription="This is a simple dictionary app using the free Dictionary API."
                imgURL='public/img/dictionary_app.JPG'
            />
        </>
    )
}

export default Portfolio;