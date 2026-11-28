import './App.css'
import { greeting } from './greeting'
import ThemeToggle from './ThemeToggle'

function App() {
  return (
    <main>
      <ThemeToggle />
      <h1>Autopilot Ship Test</h1>
      <p>{greeting('world')}</p>
    </main>
  )
}

export default App
