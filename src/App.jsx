import { BrowserRouter, Route, Routes, Link } from 'react-router-dom'
import './App.css'
import Hello from './views/Hello'
import Test from './views/Test'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route Component={Hello} path='/'/>
          <Route Component={Test} path='/test' />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
