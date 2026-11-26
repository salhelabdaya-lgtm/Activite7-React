import React from 'react'

export default function UserCard(props) {
    const {nom,age,iStudent,Adress,Style} = props
    const Student = iStudent ? "Étudiant(e)":"Non étudiant(e)"
    const {city,country} = Adress
  return (
        <div style={Style}>
            <p>Nom: {nom}</p>
            <p>Age: {age}</p>
            <p>{Student}</p>
            <p>City :{city} et Contry :{country}</p>

        </div>
  )
}
