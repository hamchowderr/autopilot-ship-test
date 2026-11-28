import './App.css'
import About from './About'
import BuildInfo from './BuildInfo'
import Footer from './Footer'
import { greeting } from './greeting'

type AppProps = {
  path?: string
}

function Home() {
  return (
    <section>
      <h1>Autopilot Ship Test</h1>
      <p>{greeting('world')}</p>
    </section>
  )
}

function App({ path = window.location.pathname }: AppProps) {
  const isAbout = path.replace(/\/+$/, '') === '/about'
  return (
    <>
      <nav className="site-nav">
        <a href="/">Home</a> · <a href="/about">About</a>
      </nav>
      <main>{isAbout ? <About /> : <Home />}</main>
      <BuildInfo />
      <Footer />
    </>
  )
}

export default App
