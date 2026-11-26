import React from "react";

function Footer({ stagiaires, stagiairesFiltres }) {

  const nombreTotal = stagiaires.length;

  const nombreFiltres = stagiairesFiltres.length;

  const calculerAge = (dateNaissance) => {
    const naissance = new Date(dateNaissance);
    const aujourdHui = new Date();

    let age = aujourdHui.getFullYear() - naissance.getFullYear();

    const mois = aujourdHui.getMonth() - naissance.getMonth();

    if (
      mois < 0 ||
      (mois === 0 && aujourdHui.getDate() < naissance.getDate())
    ) {
      age--;
    }

    return age;
  };

  const moyenneAge = stagiaires.length > 0
    ? stagiaires.reduce(
        (total, s) => total + calculerAge(s.dateNaissance), 0
      ) / stagiaires.length
    : 0;

  return (
    <footer className="footer">
      <h2>Statistiques des stagiaires</h2>

      <p>Nombre total de stagiaires : {nombreTotal}</p>

      <p>Nombre de stagiaires filtrés : {nombreFiltres}</p>

      <p>Moyenne d'âge : {moyenneAge.toFixed(1)} ans</p>
    </footer>
  );
}

export default Footer;
