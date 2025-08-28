import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './Home.jsx'
import Image_Uploader from './Image_Uploader.jsx'
import URL_Search from './URL_Search.jsx'
import Divider from './Divider.jsx'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
    
    <Home/>
    <Image_Uploader />
    <Divider/>
    <URL_Search/>
    </>
  )
}

export default App
