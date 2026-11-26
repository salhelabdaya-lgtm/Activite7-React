import React, { useState } from 'react'

export default function NomComplet() {
    const [nom,setNom] = useState('')
    const [prenom,sePrenom] = useState('')
  return (
    <div>
        Saisir un nom <input type="text" value={nom} onChange={(e)=>setNom(e.target.value)} />
        <br />
        {nom}
    </div>
  )
}
