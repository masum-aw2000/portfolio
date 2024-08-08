import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './styles/index.css';
import Header from './components/navigation/Header';
import Hero from './components/pages/Hero';
import Portfolio from './components/pages/Portfolio';
import Contact from './components/pages/Contact';

function App() {

  return (
    <div className='container'>
      {/* header */}
      <section id="header">
        <Header />
      </section>
      <Router>
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Router>

      {/* <hr></hr> */}
      {/* portfolio */}
      {/*<section id='portfolio'>
      <h1>Projects</h1>
        <Portfolio/>
      </section>
      <hr></hr>
    
      <section id='contact'>
        <Contact />
      </section>*/}
    </div>
  )
}

export default App
