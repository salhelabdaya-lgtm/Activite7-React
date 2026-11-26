
import React, { useState } from "react";
import { produits as produitsDepart } from "./data";
import Header from "./components/Header";
import ChercherBar from "./components/ChercherBar";
import ResultatList from "./components/ResultatList";
import FormulaireAjout from "./components/FormulaireAjout";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [categorie, setCategorie] = useState("Tous");
  const [listeProduits, setListeProduits] = useState(produitsDepart);

  function handleCategorieChange(categorieChoisie) {
    setCategorie(categorieChoisie);
  }

  function handleAddProduct(nouveauProduit) {
    setListeProduits([...listeProduits, nouveauProduit]);
  }

  const produitsFiltres =
    categorie === "Tous"
      ? listeProduits
      : listeProduits.filter(
          (produit) => produit.categorie === categorie
        );

  return (
    <div className="app">
      <Header />

      <ChercherBar
        onCategorieChange={handleCategorieChange}
      />

      <FormulaireAjout
        onAddProduct={handleAddProduct}
      />

      <ResultatList
        produits={produitsFiltres}
      />

      <Footer produits={listeProduits} />
    </div>
  );
}

export default App;
