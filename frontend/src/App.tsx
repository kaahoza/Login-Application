import {BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Login from './components/Login'
// import NotFound from './components/NotFound'
const App = () => {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login />} />
      {/* <Route path='*' element = {<NotF/> } /> */}
    </Routes>
    </BrowserRouter>
  )
}

export default App
