import React from 'react'
import ProductList from './ProductList';


function App() {
    const produits = [ 
        { id: 1, name: "Ordinateur", price: 1200, disponible: true, description: "Un ordinateur portable performant." }, 
        { id: 2, name: "Clavier", price: 50, disponible: true, description: "Clavier mécanique avec rétroéclairage." }, 
        { id: 3, name: "Souris", price: 30, disponible: false, description: "Souris sans fil ergonomique." } 
    ]; 
    const Style = {backgroundColor:"red",margin:'20px',padding:'10px'}
  return (
    <div>
      <h1><center>Liste de Produit :</center></h1>
      <center><ProductList produits = {produits}></ProductList></center>
    </div>
    
  )
}

export default App