
import { useState } from "react";
import { stagiaires as stagiairesDepart } from "./stagiaires";

import Header from "./components/Header";
import ChercheFiliere from "./components/ChercheFiliere";
import StagiairesList from "./components/StagiairesList";
import FormulaireAjout from "./components/FormulaireAjout";
import Footer from "./components/Footer";

import "./App.css";

function App() {

  const [selectedFiliere, setSelectedFiliere] = useState("Toutes");

  const [listeStagiaires, setListeStagiaires] = useState(stagiairesDepart);

  function handleFiliereChange(filiereChoisie) {
    setSelectedFiliere(filiereChoisie);
  }

  function handleAddStagiaire(nouveauStagiaire) {
    setListeStagiaires([...listeStagiaires, nouveauStagiaire]);
  }

  const stagiairesFiltres =
    selectedFiliere === "Toutes"
      ? listeStagiaires
      : listeStagiaires.filter(
          (stagiaire) => stagiaire.filiere === selectedFiliere
        );

  return (
    <div className="app">

      <Header />

      <ChercheFiliere
        onFiliereChange={handleFiliereChange}
      />

      <FormulaireAjout
        onAddStagiaire={handleAddStagiaire}
      />

      <StagiairesList
        stagiaires={stagiairesFiltres}
        selectedFiliere={selectedFiliere}
      />

      <Footer
        stagiaires={listeStagiaires}
        stagiairesFiltres={stagiairesFiltres}
      />

    </div>
  );
}

export default App;
