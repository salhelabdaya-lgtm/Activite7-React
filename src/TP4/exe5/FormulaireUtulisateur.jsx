import React, { use, useState } from 'react'

export default function FormulaireUtulisateur() {
  const [nom,setNom] = useState('')
  const [prenom,setPremon] = useState('')
  const [email,setEmail] = useState('')
  const [age,setage] = useState('')
  const [user,setUser] = useState(null)
  function Afficher(e){
    e.preventDefault()
    setUser(null)
    if(nom.trim() == '' || prenom.trim() == '' || email.trim() == '' || age.trim() == ''){
      alert("tous les son obligatoir")
      return
    }
    if(email.indexOf('@')==-1){
      alert("l'email doit contenir @")
      return
    }
    setUser(nom,prenom,age,email)
    setNom('')
    setPremon('')
    setage('')
    setEmail('')
  }
  
  return (
    <div>
        <h2>Formulair utilisateur</h2>
        <form action="" onSubmit={Afficher}>
          <table>
            <tbody>
              <tr>
                <td>nom :</td>
                <td><input type="text" value={nom} onChange={(e) => setNom(e.target.value)} name="" id="" /></td>
              </tr>
              <tr>
                <td>prenom :</td>
                <td><input type="text" value={prenom} onChange={(e) => setPremon(e.target.value)} name="" id="" /></td>
              </tr>
              <tr>
                <td>email :</td>
                <td><input type="text" value={email} onChange={(e) => setEmail(e.target.value)} name="" id="" /></td>
              </tr>
              <tr>
                <td>age :</td>
                <td><input type="text" value={age} onChange={(e) => setage(e.target.value)} name="" id="" /></td>
              </tr>
              <tr>
                <td colSpan={2}><input type="submit" value="envoyer"  /></td>
              </tr>
            </tbody>
          </table>
        </form>
        {
          use !== null && <div>
            <P>{nom}</P>
            <p>{prenom}</p>
            <p>{email}</p>
            <p>{age}</p>
          </div>
        }
    </div>
  )
}
