
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Preview from './pages/Preview'

function App() {
 

  return (
    <>
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/preview' element={<Preview/>}/>
     </Routes>
    </>
  )
}

export default App
