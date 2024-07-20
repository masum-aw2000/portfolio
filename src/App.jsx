import '/public/styles/index.css';
import Header from './components/navigation/Header';
import Hero from './components/pages/Hero';
import Portfolio from './components/pages/Portfolio';
import Contact from './components/pages/Contact';

function App() {

  return (
    <div className='container'>
    {/* header */}
      <Header />
      {/* hero */}
      <section id='hero'>
        <Hero />
      </section>
      <hr></hr>
      {/* portfolio */}
      <section id='portfolio'>
      <h1>Projects</h1>
        <Portfolio/>
      </section>
      <hr></hr>
      {/* contact */}
      <section id='contact'>
        <Contact />
      </section>

    </div>
  )
}

export default App
