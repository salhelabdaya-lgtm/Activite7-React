import React from "react";
import { filieres } from "../filieres";

function ChercheFiliere({ onFiliereChange }) {
  return (
    <div className="recherche">
      <label>Choisir une filière :</label>

      <select onChange={(e) => onFiliereChange(e.target.value)}>
        <option value="Toutes">Toutes les filières</option>

        {filieres.map((filiere) => (
          <option key={filiere.id} value={filiere.nom}>
            {filiere.nom}
          </option>
        ))}
      </select>
    </div>
  );
}

export default ChercheFiliere;
