import React from 'react'
import ListPost from './ListPost'
// import { BrowserRouter, Route, Routes } from 'react-router-dom'
// import Chrono from './Chrono'
// import Homme from './Homme'
// import Compteur from './Compteur'
// import Formulaire from './Formulaire'


export default function App() {
  return (
    <div>
        {/* <BrowserRouter>
      <Routes>
        <Route path='/Homme' element={<Homme/>}/>
        <Route path='/Chrono' element={<Chrono />}/>
        <Route path='/Compteur' element={<Compteur />}/>
        <Route path='/Formulaire' element={<Formulaire />}/>
      </Routes>
      
    </BrowserRouter> */}
    <ListPost></ListPost>
    </div>
  )
}
