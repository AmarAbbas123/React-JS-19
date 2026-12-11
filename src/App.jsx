import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="app">
      <p className="eyebrow">Your React app is ready</p>
      <h1>Hello, React!</h1>
      <p className="description">
        Start building something great. Edit <code>src/App.jsx</code> to get
        started.
      </p>
      <button className="counter" onClick={() => setCount((value) => value + 1)}>
        Count: {count}
      </button>
    </main>
  )
}

export default App
