import React from 'react'
import ProductItem from "./ProductItem";

function ResultatList({ produits }) {
  return (
    <div className="resultats">
      <h2>Liste des produits</h2>

      {produits.length === 0 ? (
        <p className="message">
          Aucun produit trouvé pour cette catégorie.
        </p>
      ) : (
        <>
          <p>Nombre de produits affichés : {produits.length}</p>

          <table>
            <thead>
              <tr>
                <th>Nom</th>
                <th>Catégorie</th>
                <th>Prix unitaire</th>
                <th>Quantité</th>
                <th>Valeur totale</th>
              </tr>
            </thead>

            <tbody>
              {produits.map((produit) => (
                <ProductItem key={produit.id} produit={produit} />
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}

export default ResultatList;
