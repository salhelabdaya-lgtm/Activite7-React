import React from "react";

function StagiaireItem({ stagiaire }) {
  return (
    <tr>
      <td>{stagiaire.nom}</td>
      <td>{stagiaire.prenom}</td>
      <td>{stagiaire.filiere}</td>
      <td>{stagiaire.telephone}</td>
      <td>{stagiaire.dateNaissance}</td>
    </tr>
  );
}

export default StagiaireItem;
