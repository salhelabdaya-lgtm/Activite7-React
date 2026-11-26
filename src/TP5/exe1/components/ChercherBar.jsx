import React from 'react'

function ChercherBar({ onCategorieChange }) {
  return (
    <div className="chercher">
      

      <select onChange={(e) => onCategorieChange(e.target.value)}>
        <option value="Tous">Choisir une catégories</option>
        <option value="Fruit">Fruit</option>
        <option value="Légume">Légume</option>
        <option value="Laitier">Laitier</option>
        <option value="Épicerie">Épicerie</option>
        <option value="Boisson">Boisson</option>
      </select>
    </div>
  );
}

export default ChercherBar;

