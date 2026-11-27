import './App.css'
import { greeting } from './greeting'

function App() {
  return (
    <main>
      <h1>Autopilot Ship Test</h1>
      <p>{greeting('world')}</p>
    </main>
  )
}

export default App

