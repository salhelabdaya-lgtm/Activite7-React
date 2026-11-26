import React from 'react'

function Footer({ produits }) {

  const stockTotal = produits.reduce(
    (acc, produit) => acc + produit.quantite,
    0
  );

  const valeurTotale = produits.reduce(
    (total, produit) => total + produit.prix * produit.quantite,
    0
  );

  return (
    <footer className="footer">
      <h2>Statistiques du stock</h2>

      <p>Nombre total de produits : {produits.length}</p>
      <p>Quantité totale en stock : {stockTotal}</p>
      <p>Valeur totale du stock : {valeurTotale.toFixed(2)} DH</p>
    </footer>
  );
}

export default Footer;

