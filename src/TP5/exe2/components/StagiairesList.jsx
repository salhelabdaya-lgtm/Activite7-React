import React from "react";
import StagiaireItem from "./StagiaireItem";

function StagiairesList({ stagiaires, selectedFiliere }) {
  return (
    <div className="liste">
      <h2>Liste des stagiaires</h2>

      {stagiaires.length === 0 ? (
        <p className="message">
          Aucun stagiaire trouvé pour cette filière.
        </p>
      ) : (
        <>
          <p>Nombre de stagiaires affichés : {stagiaires.length}</p>

          <table>
            <thead>
              <tr>
                <th>Nom</th>
                <th>Prénom</th>
                <th>Filière</th>
                <th>Téléphone</th>
                <th>Date de naissance</th>
              </tr>
            </thead>

            <tbody>
              {stagiaires.map((stagiaire) => (
                <StagiaireItem
                  key={stagiaire.id}
                  stagiaire={stagiaire}
                />
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}

export default StagiairesList;
