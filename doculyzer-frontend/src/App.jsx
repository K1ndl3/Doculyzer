import { useState } from 'react'
import './App.css'
import PDFInput from './components/PDFInput/PDFInput.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <PDFInput></PDFInput> 

    </>
  )
}

export default App
