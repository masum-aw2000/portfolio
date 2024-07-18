import '/public/styles/index.css';
import Header from './components/navigation/Header';
import Hero from './components/pages/Hero';
import Portfolio from './components/pages/Portfolio';

function App() {

  return (
    <div className='container'>
      <Header />
      <section id='hero'>
        <Hero />
      </section>
      <hr></hr>
      <section id='portfolio'>
        <Portfolio/>
      </section>

    </div>
  )
}

export default App
