import React from 'react'

function ProductItem({ produit }) {
  return (
    <tr>
      <td>{produit.nom}</td>
      <td>{produit.categorie}</td>
      <td>{produit.prix.toFixed(2)} DH</td>
      <td>{produit.quantite}</td>
      <td>{(produit.prix * produit.quantite).toFixed(2)} DH</td>
    </tr>
  );
}

export default ProductItem;
