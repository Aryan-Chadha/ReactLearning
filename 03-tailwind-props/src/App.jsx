import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/Card'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 className='bg-emerald-400 text-black p-4 rounded-xl mb-5'>Tailwind Test</h1>
      <Card username="Batman" btnText="click me"/>
      <Card username="Batman2" btnText="visit me"/>
    </>
  )
}

export default App
