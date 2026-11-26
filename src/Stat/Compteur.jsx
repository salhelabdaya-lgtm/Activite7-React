import React, { useState } from 'react'

export default function Compteur() {
    const [Compteur,SetCompteur] = useState(0)
    function incriment(){
        SetCompteur(Compteur+1)
    }
    function decriment(){
        SetCompteur(Compteur-1)
    }
  return (
    <div>
        <button onClick={incriment}>incrémenter</button>
        <button onClick={decriment}>décrimenter</button>
        {Compteur}
    </div>
  )
}
