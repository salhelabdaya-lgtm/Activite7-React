import React, { useState }from 'react'

export default function Afficher() {
    const [isVisible,setIsVisibl] = useState(true)
    function Afficheur(){
        
        /*function teggel(){
            if(isVisible == true)
                setIsVisibl(false)
            else
                setIsVisibl(true)
        }*/
        setIsVisibl(!isVisible)
    }
  return (
    <div>
        <button style={{color:isVisible?'red':'green'}} onClick={()=>setIsVisibl(previos =>!previos)}>{isVisible ? "Maseque":"Afficher"}</button>
        {isVisible && <h2>bienvenu Aya</h2>}
    </div>
  )
}
