import React, { useState } from "react";
import { filieres } from "../filieres";

function FormulaireAjout({ onAddStagiaire }) {

  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [filiere, setFiliere] = useState("FUS");
  const [telephone, setTelephone] = useState("");
  const [dateNaissance, setDateNaissance] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const nouveauStagiaire = {
      id: Date.now(),
      nom: nom,
      prenom: prenom,
      filiere: filiere,
      telephone: telephone,
      dateNaissance: dateNaissance
    };

    onAddStagiaire(nouveauStagiaire);

    setNom("");
    setPrenom("");
    setFiliere("FUS");
    setTelephone("");
    setDateNaissance("");
  }

  return (
    <div className="formulaire">
      <h2>Ajouter un stagiaire</h2>

      <form onSubmit={handleSubmit}>

        <label>Nom :</label>
        <input
          type="text"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          required
        />

        <label>Prénom :</label>
        <input
          type="text"
          value={prenom}
          onChange={(e) => setPrenom(e.target.value)}
          required
        />

        <label>Filière :</label>
        <select
          value={filiere}
          onChange={(e) => setFiliere(e.target.value)}
        >
          {filieres.map((f) => (
            <option key={f.id} value={f.nom}>
              {f.nom}
            </option>
          ))}
        </select>

        <label>Téléphone :</label>
        <input
          type="tel"
          value={telephone}
          onChange={(e) => setTelephone(e.target.value)}
          required
        />

        <label>Date de naissance :</label>
        <input
          type="date"
          value={dateNaissance}
          onChange={(e) => setDateNaissance(e.target.value)}
          required
        />

        <button type="submit">Ajouter</button>

      </form>
    </div>
  );
}

export default FormulaireAjout;
