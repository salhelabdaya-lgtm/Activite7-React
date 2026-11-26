import React, { useState } from 'react'

export default function Somme() {
    const [A,setA] = useState('')
    const [B,setB] = useState('')
    const [error,setError] =useState('')
    const [resultat,setResultat] = useState(null)
    function calculer(){
        setError('')
            if(A.trim() ===''|| B.trim()===''){
                setError('Tous les champ sont obligatoire!!!')
                return
            }
            if(isNaN(A.trim() || isNaN(B.trim()))){
                setError('les Champ doivent etre numérique!!!')
                return
            }
            setResultat(Number(A)+Number(B))
    }
  return (
    <div>
        Saisir A : <input type="text" value={A} onChange={(e)=>setA(e.target.value)} />
        <br />
        Saisir B : <input type="text" value={B} onChange={(e)=>setB(e.target.value)} />
        <br />
        <button onClick={calculer}>Calculer</button>
        {error !==''&&<p style={{color:'red'}}>{error}</p>}
        {resultat !== null && <p>La Somme est : {resultat}</p>}

    </div>
  )
}
