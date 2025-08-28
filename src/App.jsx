import './App.css'
import Footer from './compenents/Footer/footer'
import Header from './compenents/Header'
import List from './compenents/List'
import Form from './compenents/Form'
import Images from './compenents/Images'
import Home from './compenents/pages/Home'
import { Route, Routes } from 'react-router-dom'
function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/' element={<Home />} />
      </Routes>
    </>
  )
}

export default App
