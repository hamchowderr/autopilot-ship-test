import './App.css'
import { greeting } from './greeting'
import NotFound from './NotFound'

function Home() {
  return (
    <main>
      <h1>Autopilot Ship Test</h1>
      <p>{greeting('world')}</p>
    </main>
  )
}

function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  return path === '/' ? <Home /> : <NotFound />
}

export default App
