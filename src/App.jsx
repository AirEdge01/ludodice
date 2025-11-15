import React from 'react'
import Dice from './pages/Dice'
import { Route, Routes} from 'react-router-dom'

const App = () => {
  return (
    <>
    <Routes>
      <Route path ='/' element={<Dice/>}/>
    </Routes>
    </>
  )
}

export default App

