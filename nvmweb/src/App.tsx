import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Home from './components/home'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="App">
      <Navbar />
      <Home />
    </div>
  )
}

export default App
