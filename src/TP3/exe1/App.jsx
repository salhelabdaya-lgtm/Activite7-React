import React from 'react'
import UseCard from './UserCard.jsx'

function App() {
  const nom = "Aya"
  const age = 20
  const iStudent = true
  const Adress = {city:"Marrakech",country:"Maroc"}
  const Style = {backgroundColor:"red",margin:'20px',padding:'10px'}
  return (
    <div>
          <UseCard nom = {nom} age= {age} iStudent ={iStudent} Adress={Adress} Style={Style}></UseCard>
          <UseCard nom = {'Hajar'} age= {age} iStudent ={false} Adress={Adress} Style={Style}></UseCard>
    </div>
  )
}

export default App