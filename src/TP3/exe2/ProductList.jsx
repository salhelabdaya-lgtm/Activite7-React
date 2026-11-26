import React from 'react'

export default function ProductList(props) {
    const {produits} = props
  return (
    <div >
        <table border={1}>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Nom</th>
                    <th>Prix</th> 
                    <th>Disponible</th>
                    <th>Description</th>  
                </tr>
            </thead>

            <tbody>
                {produits.map((produit)=>(
                    <tr key={produit.id}>
                        <td>{produit.id}</td>
                        <td>{produit.name}</td>
                        <td>{produit.price}</td>
                        <td>{produit.disponible ?"Oui":"Nom"}</td>
                        <td>{produit.description}</td>
                    </tr>
                ))}
            </tbody>
            
        </table>
    </div>
  )
}
