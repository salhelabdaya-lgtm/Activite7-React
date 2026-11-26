import React, { useState } from 'react'

export default function Calculette() {
    const [A,setA] = useState('')
    const [B,setB] = useState('')
    const [Op,setOp] = useState('+')
    const [error,setError] =useState('')
    const [resultat,setResultat] = useState(null)
    function calculer(){
        setResultat('')
        setError('')
            if(A.trim() ===''|| B.trim()===''){
                setError('Tous les champ sont obligatoire!!!')
                return
            }
            if(isNaN(A.trim() || isNaN(B.trim()))){
                setError('les Champ doivent etre numérique!!!')
                return
            }
            if(Op == '+'){
                setResultat(Number(A)+Number(B))
                return
            }
            if(Op == '-'){
                setResultat(Number(A)-Number(B))
                return
            }
            if(Op == '*'){
                setResultat(Number(A)*Number(B))
                return
            }
            if(Op == '/'){
                setResultat(Number(A)/Number(B))
                return
            }

    }
  return (
    <div>
         Saisir A : <input type="text" value={A} onChange={(e)=>setA(e.target.value)} />
        <br />
        Saisir B : <input type="text" value={B} onChange={(e)=>setB(e.target.value)} />
        <select name="" id="" onChange={(e)=>setOp(e.target.value)} >
            <option value="+">+</option>
            <option value="-">-</option>
            <option value="*">*</option>
            <option value="/">/</option>
        </select>
        <br />
        
        {error !==''&&<p style={{color:'red'}}>{error}</p>}
        {resultat !== null && Op =='+'? <p>La Somme {resultat}</p>:
        resultat !== null && Op =='-' ?<p>La dission {resultat}</p>:
        resultat !== null && Op =='*'?<p>La Produit {resultat}</p>:
        resultat !== null && Op =='/'&& <p>Le division {resultat}</p>}
        <br />
        <button onClick={calculer}>Calculer</button>
    </div>
  )
}
